import * as vscode from 'vscode';
import { getFeatureInfo } from './webFeatures';

export class DiagnosticProvider {
    private diagnosticCollection: vscode.DiagnosticCollection;
    private timeout: NodeJS.Timeout | null = null;
    
    constructor() {
        this.diagnosticCollection = vscode.languages.createDiagnosticCollection('baseline-checker');
    }
    
    public activate(context: vscode.ExtensionContext) {
        context.subscriptions.push(
            vscode.workspace.onDidChangeTextDocument(this.onDidChangeTextDocument, this),
            vscode.workspace.onDidOpenTextDocument(document => {
                this.updateDiagnostics(document);
            }, this),
            vscode.workspace.onDidCloseTextDocument(document => {
                this.diagnosticCollection.delete(document.uri);
            }, this),
            vscode.workspace.onDidChangeConfiguration(this.onDidChangeConfiguration, this)
        );
        
        // Initial check of active editor
        if (vscode.window.activeTextEditor) {
            this.updateDiagnostics(vscode.window.activeTextEditor.document);
        }
    }
    
    private onDidChangeConfiguration(e: vscode.ConfigurationChangeEvent) {
        if (e.affectsConfiguration('baseline-checker.enableDiagnostics')) {
            if (vscode.window.activeTextEditor) {
                this.updateDiagnostics(vscode.window.activeTextEditor.document);
            }
        }
    }
    
    private onDidChangeTextDocument(e: vscode.TextDocumentChangeEvent) {
        if (e.document.languageId !== 'css' && 
            e.document.languageId !== 'javascript' && 
            e.document.languageId !== 'typescript' && 
            e.document.languageId !== 'html') {
            return;
        }
        
        // Debounce diagnostic updates
        if (this.timeout) {
            clearTimeout(this.timeout);
        }
        
        this.timeout = setTimeout(() => {
            this.updateDiagnostics(e.document);
        }, 500);
    }
    
    private updateDiagnostics(document: vscode.TextDocument) {
        const enableDiagnostics = vscode.workspace.getConfiguration('baseline-checker').get('enableDiagnostics', true);
        
        if (!enableDiagnostics) {
            this.diagnosticCollection.delete(document.uri);
            return;
        }
        
        const diagnostics: vscode.Diagnostic[] = [];
        const text = document.getText();
        const lines = text.split('\n');
        
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const words = line.split(/[\s\(\)\{\}\[\]\,\;\:\.]+/);
            let columnIndex = 0;
            
            for (const word of words) {
                if (word.length < 2) continue;
                
                const featureInfo = getFeatureInfo(word);
                if (featureInfo && featureInfo.baselineStatus === 'false') {
                    const startIndex = line.indexOf(word, columnIndex);
                    if (startIndex !== -1) {
                        const range = new vscode.Range(
                            new vscode.Position(i, startIndex),
                            new vscode.Position(i, startIndex + word.length)
                        );
                        
                        const diagnostic = new vscode.Diagnostic(
                            range,
                            `"${featureInfo.name}" has limited browser support`,
                            vscode.DiagnosticSeverity.Warning
                        );
                        
                        diagnostic.source = 'Baseline Checker';
                        diagnostics.push(diagnostic);
                    }
                }
                columnIndex = line.indexOf(word, columnIndex) + word.length;
            }
        }
        
        this.diagnosticCollection.set(document.uri, diagnostics);
    }
}
