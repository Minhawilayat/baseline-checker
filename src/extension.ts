import * as vscode from 'vscode';
import { HoverProvider } from './hoverProvider';
import { DiagnosticProvider } from './diagnosticProvider';
import { StatusBarProvider } from './statusBarProvider';
import { CommandProvider } from './commandProvider';

export function activate(context: vscode.ExtensionContext) {
    console.log('Baseline Checker extension is now active!');
    
    const hoverProvider = new HoverProvider();
    const diagnosticProvider = new DiagnosticProvider();
    const statusBarProvider = new StatusBarProvider();
    const commandProvider = new CommandProvider(diagnosticProvider);
    
    context.subscriptions.push(
        vscode.languages.registerHoverProvider(
            { scheme: 'file', language: 'css' }, 
            hoverProvider
        )
    );
    
    context.subscriptions.push(
        vscode.languages.registerHoverProvider(
            { scheme: 'file', language: 'javascript' }, 
            hoverProvider
        )
    );
    
    context.subscriptions.push(
        vscode.languages.registerHoverProvider(
            { scheme: 'file', language: 'typescript' }, 
            hoverProvider
        )
    );
    
    context.subscriptions.push(
        vscode.languages.registerHoverProvider(
            { scheme: 'file', language: 'html' }, 
            hoverProvider
        )
    );
    
    diagnosticProvider.activate(context);
    statusBarProvider.activate(context);
    commandProvider.activate(context);
}

export function deactivate() {}
