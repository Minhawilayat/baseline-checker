import * as vscode from 'vscode';
import { getFeatureInfo } from './webFeatures';

export class HoverProvider implements vscode.HoverProvider {
    provideHover(
        document: vscode.TextDocument,
        position: vscode.Position,
        token: vscode.CancellationToken
    ): vscode.ProviderResult<vscode.Hover> {
        const range = document.getWordRangeAtPosition(position);
        if (!range) {
            return undefined;
        }
        
        const word = document.getText(range);
        const featureInfo = getFeatureInfo(word);
        
        if (!featureInfo) {
            return undefined;
        }
        
        const markdownString = new vscode.MarkdownString();
        markdownString.appendMarkdown(`## ${featureInfo.name}\n\n`);
        markdownString.appendMarkdown(`**Baseline Status**: ${this.getStatusBadge(featureInfo.baselineStatus)}\n\n`);
        markdownString.appendMarkdown(`**Browser Support**:\n`);
        
        if (featureInfo.supportedBy.chrome) {
            markdownString.appendMarkdown(`- ✅ Chrome: ${featureInfo.supportedBy.chrome}\n`);
        } else {
            markdownString.appendMarkdown(`- ❌ Chrome: Not supported\n`);
        }
        
        if (featureInfo.supportedBy.firefox) {
            markdownString.appendMarkdown(`- ✅ Firefox: ${featureInfo.supportedBy.firefox}\n`);
        } else {
            markdownString.appendMarkdown(`- ❌ Firefox: Not supported\n`);
        }
        
        if (featureInfo.supportedBy.safari) {
            markdownString.appendMarkdown(`- ✅ Safari: ${featureInfo.supportedBy.safari}\n`);
        } else {
            markdownString.appendMarkdown(`- ❌ Safari: Not supported\n`);
        }
        
        if (featureInfo.supportedBy.edge) {
            markdownString.appendMarkdown(`- ✅ Edge: ${featureInfo.supportedBy.edge}\n`);
        } else {
            markdownString.appendMarkdown(`- ❌ Edge: Not supported\n`);
        }
        
        markdownString.appendMarkdown(`\n**Baseline Date**: ${featureInfo.baselineDate}\n\n`);
        
        if (featureInfo.specUrl) {
            markdownString.appendMarkdown(`[Specification](${featureInfo.specUrl}) | `);
        }
        
        if (featureInfo.mdnUrl) {
            markdownString.appendMarkdown(`[MDN Documentation](${featureInfo.mdnUrl})`);
        }
        
        return new vscode.Hover(markdownString);
    }
    
    private getStatusBadge(status: string): string {
        switch (status) {
            case 'high':
                return '🟢 Widely Available';
            case 'low':
                return '🟡 Newly Available';
            default:
                return '🔴 Limited Availability';
        }
    }
}
