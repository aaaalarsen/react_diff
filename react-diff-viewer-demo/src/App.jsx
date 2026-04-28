import { useState } from 'react';
import ReactDiffViewer from 'react-diff-viewer-continued';
import './App.css';

function App() {
  const [oldValue, setOldValue] = useState('このテキストボックスに入力してください\nいくつか違う行を\n作ってみましょう。');
  const [newValue, setNewValue] = useState('この左側のテキストボックスに入力してください\nいくつか違う行を\n追加して作ってみましょう。\n\n新しい行です。');

  return (
    <div className="container">
      <h2>React Diff Viewer Demo</h2>
      <p>上のテキストボックスを編集すると、下のビューワーに差分が表示されます。</p>
      
      <div className="input-container">
        <div className="input-box">
          <h3>元のテキスト (Old)</h3>
          <textarea 
            value={oldValue} 
            onChange={(e) => setOldValue(e.target.value)} 
          />
        </div>
        <div className="input-box">
          <h3>変更後のテキスト (New)</h3>
          <textarea 
            value={newValue} 
            onChange={(e) => setNewValue(e.target.value)} 
          />
        </div>
      </div>

      <div className="diff-viewer-container">
        <ReactDiffViewer 
          oldValue={oldValue} 
          newValue={newValue} 
          splitView={true} 
          useDarkTheme={false}
          hideLineNumbers={true}
          showDiffOnly={false}
        />
      </div>
    </div>
  );
}

export default App;
