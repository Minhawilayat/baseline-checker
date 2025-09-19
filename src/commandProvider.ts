import * as vscode from 'vscode';
import { DiagnosticProvider } from './diagnosticProvider';
import { getAllFeatures } from './webFeatures';

export class CommandProvider {
    constructor(private diagnosticProvider: DiagnosticProvider) {}
    
    public activate(context: vscode.ExtensionContext) {
        context.subscriptions.push(
            vscode.commands.registerCommand('baseline-checker.checkFile', () => {
                this.checkCurrentFile();
            }),
            vscode.commands.registerCommand('baseline-checker.generateReport', () => {
                this.generateReport();
            })
        );
    }
    
    private checkCurrentFile() {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showInformationMessage('No active editor');
            return;
        }
        
        this.diagnosticProvider['updateDiagnostics'](editor.document);
        vscode.window.showInformationMessage('Baseline Checker: File checked for compatibility');
    }
    
    private generateReport() {
        const panel = vscode.window.createWebviewPanel(
            'baselineReport',
            'Baseline Compatibility Report',
            vscode.ViewColumn.One,
            {}
        );
        
        const features = getAllFeatures();
        let html = `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Baseline Compatibility Report</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        padding: 20px;
                        color: #333;
                    }
                    h1 {
                        color: #0066cc;
                    }
                    table {
                        width: 100%;
                        border-collapse: collapse;
                        margin-top: 20px;
                    }
                    th, td {
                        border: 1px solid #ddd;
                        padding: 8px;
                        text-align: left;
                    }
                    th {
                        background-color: #f2f2f2;
                    }
                    .status-high {
                        color: green;
                        font-weight: bold;
                    }
                    .status-low {
                        color: orange;
                        font-weight: bold;
                    }
                    .status-false {
                        color: red;
                        font-weight: bold;
                    }
                </style>
            </head>
            <body>
                <h1>Baseline Compatibility Report</h1>
                <p>This report shows the baseline status and browser support for various web features.</p>
                <table>
                    <tr>
                        <th>Feature</th>
                        <th>Baseline Status</th>
                        <th>Chrome</th>
                        <th>Firefox</th>
                        <th>Safari</th>
                        <th>Edge</th>
                    </tr>
        `;
        
        for (const feature of features) {
            const statusClass = `status-${feature.baselineStatus}`;
            html += `
                <tr>
                    <td>${feature.name}</td>
                    <td class="${statusClass}">${this.getStatusText(feature.baselineStatus)}</td>
                    <td>${feature.supportedBy.chrome || 'Not supported'}</td>
                    <td>${feature.supportedBy.firefox || 'Not supported'}</td>
                    <td>${feature.supportedBy.safari || 'Not supported'}</td>
                    <td>${feature.supportedBy.edge || 'Not supported'}</td>
                </tr>
            `;
        }
        
        html += `
                </table>
            </body>
            </html>
        `;
        
        panel.webview.html = html;
    }
    
    private getStatusText(status: string): string {
        switch (status) {
            case 'high':
                return 'Widely Available';
            case 'low':
                return 'Newly Available';
            default:
                return 'Limited Availability';
        }
    }
}
