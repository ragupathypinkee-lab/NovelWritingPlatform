import { useState, useCallback, useRef } from 'react';

/**
 * 复制到剪贴板的自定义 Hook
 * 
 * @returns [copied, copy] 元组
 * - copied: 布尔值，表示是否已成功复制
 * - copy: 函数，接收文本参数进行复制
 * 
 * @example
 * const [copied, copy] = useCopyToClipboard();
 * 
 * // 使用
 * <button onClick={() => copy('要复制的文本')}>
 *   {copied ? '已复制' : '复制'}
 * </button>
 */
export function useCopyToClipboard(): [boolean, (text: string) => Promise<void>] {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copy = useCallback(async (text: string): Promise<void> => {
    // 清除之前的定时器
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    try {
      // 检查是否支持 Clipboard API
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        // 降级方案：使用 document.execCommand
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);

        if (!successful) {
          throw new Error('复制失败');
        }
      }

      setCopied(true);

      // 2秒后自动重置
      timeoutRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error('复制到剪贴板失败:', error);
      setCopied(false);
    }
  }, []);

  return [copied, copy];
}

export default useCopyToClipboard;
