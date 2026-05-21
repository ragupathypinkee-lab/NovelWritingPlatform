import { Search, Copy, Check } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [copied, setCopied] = useState(false);

  const copyApiKey = () => {
    navigator.clipboard.writeText('YOUR_DEEPSEEK_API_KEY');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="h-16 border-b border-border bg-card/50 backdrop-blur-sm flex items-center justify-between px-8 sticky top-0 z-40">
      {/* Search */}
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
          <input
            type="text"
            placeholder="搜索提示词、技巧..."
            className="w-full pl-12 pr-4 py-2.5 bg-background border border-border rounded-lg 
                       text-text-primary placeholder:text-text-muted
                       focus:outline-none focus:border-accent-primary/50 focus:ring-1 focus:ring-accent-primary/50
                       transition-all duration-200"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-4 py-2 bg-background border border-border rounded-lg">
          <span className="text-sm text-text-muted">API Key:</span>
          <code className="text-sm text-text-secondary font-mono">sk-****</code>
          <button
            onClick={copyApiKey}
            className="p-1.5 hover:bg-card rounded transition-colors"
            title="复制 API Key"
          >
            {copied ? (
              <Check className="w-4 h-4 text-accent-success" />
            ) : (
              <Copy className="w-4 h-4 text-text-muted" />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-text-muted">模型:</span>
          <select className="bg-background border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-accent-primary/50">
            <option value="flash">DeepSeek-Flash</option>
            <option value="pro">DeepSeek-Pro</option>
          </select>
        </div>
      </div>
    </header>
  );
}
