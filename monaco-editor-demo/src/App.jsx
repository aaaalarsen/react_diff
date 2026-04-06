import { DiffEditor } from '@monaco-editor/react';
import './App.css';

function App() {
  return (
    <div className="container">
      <h2>Monaco Editor Demo</h2>
      <p>下の左右のエディタに直接文字を打ち込んで、差分を確認してください。</p>
      
      <div className="editor-container">
        <DiffEditor
          height="70vh"
          language="plaintext"
          original="このエディタに直接入力してください。
いくつか違う行を
作ってみましょう。"
          modified="この左側のエディタに直接入力してください。
いくつか違う行を
追加して作ってみましょう。

新しい行です。"
          options={{
            originalEditable: true, 
            readOnly: false,        
            wordWrap: 'on',
            minimap: { enabled: false },
            renderSideBySide: true, // 明示的に左右分割を指定
            renderSideBySideInlineBreakpoint: 0 // 幅が狭くても絶対に左右分割を維持（強制）
          }}
        />
      </div>
    </div>
  );
}

export default App;
