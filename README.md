# 差分表示プロジェクトの別環境での再現手順

ブラウザからのフォルダダウンロードができない環境で、コマンドとコードのコピー＆ペーストのみを使用して、2つのプロジェクト（React Diff Viewer と Monaco Editor を使ったデモ）を再現する手順です。

---

## 1. React Diff Viewer Demo の再現

`react-diff-viewer-continued` を使用した差分ビューワーのプロジェクトです。

### 1-1. プロジェクトの作成と環境構築

ターミナル（またはコマンドプロンプト）を開き、以下のコマンドを順番に実行してプロジェクトを作成し、必要なライブラリをインストールします。

```bash
# Viteを使ってReactプロジェクトを作成
npm create vite@latest react-diff-viewer-demo -- --template react

# 作成したフォルダに移動
cd react-diff-viewer-demo

# 依存パッケージをインストール
npm install

# 差分ビューワーのライブラリと、必要な prop-types をインストール
npm install react-diff-viewer-continued prop-types
```

### 1-2. コードの書き換え

プロジェクト内の `src` フォルダにあるファイルを編集します。

**① `src/App.jsx` を以下の内容にすべて書き換えます：**

```jsx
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
        />
      </div>
    </div>
  );
}

export default App;
```

**② `src/App.css` を以下の内容にすべて書き換えます：**

```css
.container {
  max-width: 95vw;
  width: 100%;
  margin: 0 auto;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

h2 {
  color: #333;
}

.input-container {
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
}

.input-box {
  flex: 1;
}

.input-box h3 {
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
}

textarea {
  width: 100%;
  height: 150px;
  padding: 10px;
  font-size: 14px;
  border: 1px solid #ccc;
  border-radius: 4px;
  resize: vertical;
}

.diff-viewer-container {
  border: 1px solid #ddd;
  border-radius: 4px;
  overflow: hidden;
}
```

### 1-3. 起動

```bash
npm run dev
```

表示されたローカルURL（例: `http://localhost:5173/` ）にブラウザでアクセスして確認します。

---

## 2. Monaco Editor Demo の再現

高機能なエディタ（Monaco Editor）を使用した差分入力プロジェクトです。

### 2-1. プロジェクトの作成と環境構築

ターミナルを開き、以下のコマンドを順番に実行します（上のプロジェクトとは別のフォルダで実行してください）。

```bash
# Viteを使ってReactプロジェクトを作成
npm create vite@latest monaco-editor-demo -- --template react

# 作成したフォルダに移動
cd monaco-editor-demo

# 依存パッケージをインストール
npm install

# Monaco Editor の React 用ライブラリをインストール
npm install @monaco-editor/react
```

### 2-2. コードの書き換え

プロジェクト内の `src` フォルダにあるファイルを編集します。

**① `src/App.jsx` を以下の内容にすべて書き換えます：**

```jsx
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
            renderSideBySide: true,
            renderSideBySideInlineBreakpoint: 0
          }}
        />
      </div>
    </div>
  );
}

export default App;
```

**② `src/App.css` を以下の内容にすべて書き換えます：**

```css
.container {
  max-width: 95vw;
  width: 100%;
  margin: 0 auto;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

h2 {
  color: #333;
}

p {
  color: #666;
  margin-bottom: 20px;
}

.editor-container {
  border: 1px solid #ccc;
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}
```

### 2-3. 起動

```bash
npm run dev
```

表示されたローカルURL（例: `http://localhost:5173/` ）にブラウザでアクセスして確認します。
