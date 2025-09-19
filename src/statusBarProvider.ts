import * as vscode from 'vscode';

export class StatusBarProvider {
    private statusBarItem: vscode.StatusBarItem;
    
    constructor() {
        this.statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
        this.statusBarItem.text = '$(check) Baseline Checker';
        this.statusBarItem.tooltip = 'Baseline Checker is active';
        this.statusBarItem.command = 'baseline-checker.checkFile';
    }
    
    public activate(context: vscode.ExtensionContext) {
        const showStatusBar = vscode.workspace.getConfiguration('baseline-checker').get('showStatusBar', true);
        
        if (showStatusBar) {
            this.statusBarItem.show();
        }
        
        context.subscriptions.push(
            vscode.workspace.onDidChangeConfiguration(e => {
                if (e.affectsConfiguration('baseline-checker.showStatusBar')) {
                    const newShowStatusBar = vscode.workspace.getConfiguration('baseline-checker').get('showStatusBar', true);
                    if (newShowStatusBar) {
                        this.statusBarItem.show();
                    } else {
                        this.statusBarItem.hide();
                    }
                }
            })
        );
    }
}
