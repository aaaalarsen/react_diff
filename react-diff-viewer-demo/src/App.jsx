import { useState } from 'react';
import ReactDiffViewer from 'react-diff-viewer-continued';
import './App.css';

function App() {
  const [oldValue, setOldValue] = useState(`【React Diff Viewer テスト用テキスト】
この機能は、2つのテキスト間の差分を視覚的に確認するためのツールです。

1. 変更がない行のテスト
ここは変更されません。そのまま表示されます。

2. 行の削除テスト
この行は変更後に丸ごと削除されます。
この行も不要になるので消えます。

3. 行の追加テスト
（ここに行が追加される予定です）

4. 単語レベルの変更（Word Diff）テスト
昔は「JavaScript」だけを使っていましたが、今は違います。
背景色は「真っ黒」でしたが、変更されました。
リンゴ、バナナ、メロンが好きです。

5. 連続する変更なし行のテスト（折りたたみ確認用）
ここから下の行は一切変更されません。
差分ツールは変更のない部分を自動的に「折りたたみ」ます。
これにより、重要な変更点だけに集中できます。
（テスト用のダミーテキスト行１）
（テスト用のダミーテキスト行２）
（テスト用のダミーテキスト行３）
（テスト用のダミーテキスト行４）
（テスト用のダミーテキスト行５）
（テスト用のダミーテキスト行６）
（テスト用のダミーテキスト行７）
（テスト用のダミーテキスト行８）
ここまで変更なし。

6. 行の入れ替えテスト
一番目の項目
二番目の項目
三番目の項目

7. 行の入れ替え＋文章変更のテスト
古い一番目の項目
古い二番目の項目

8. 長い行のテスト
この行は非常に長い文章のテスト用です。画面の幅を超えた場合に適切に折り返されるかを確認するためのダミーテキストです。あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん。

9. 空行のテスト

ここは空行のテストです。

10. コードの差分テスト
function calculateSum(a, b) {
  return a + b;
}`);

  const [newValue, setNewValue] = useState(`【React Diff Viewer テスト用テキスト】
この機能は、2つのテキスト間の差分を視覚的に確認するための非常に便利なツールです。

1. 変更がない行のテスト
ここは変更されません。そのまま表示されます。

2. 行の削除テスト

3. 行の追加テスト
この行は新しく追加されました！
複数行を追加することももちろん可能です。

4. 単語レベルの変更（Word Diff）テスト
昔は「JavaScript」だけを使っていましたが、今は「TypeScript」も使います。
背景色は「目に優しい白」に変更されました。
リンゴ、イチゴ、メロンが好きです。

5. 連続する変更なし行のテスト（折りたたみ確認用）
ここから下の行は一切変更されません。
差分ツールは変更のない部分を自動的に「折りたたみ」ます。
これにより、重要な変更点だけに集中できます。
（テスト用のダミーテキスト行１）
（テスト用のダミーテキスト行２）
（テスト用のダミーテキスト行３）
（テスト用のダミーテキスト行４）
（テスト用のダミーテキスト行５）
（テスト用のダミーテキスト行６）
（テスト用のダミーテキスト行７）
（テスト用のダミーテキスト行８）
ここまで変更なし。

6. 行の入れ替えテスト
二番目の項目
三番目の項目
一番目の項目

7. 行の入れ替え＋文章変更のテスト
新しく修正された二番目の項目です
一番目の項目はここへ移動し、テキストも少し変わりました

8. 長い行のテスト
この行は非常に長い文章のテスト用です。画面の幅を超えた場合に適切に折り返されるかを確認するためのダミーテキストです。一部削られています。あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん。

9. 空行のテスト
ここは空行のテストです。
下にも新しく空行とテキストを追加しました。

10. コードの差分テスト
function calculateTotalSum(a, b, c) {
  const sum = a + b + c;
  return sum;
}`);

  // 折りたたみ部分（スタッツ）のUIを上書きするカスタム関数
  const renderFoldMessage = (totalLines) => (
    <div className="custom-fold-message">
      ↕ 変更のない {totalLines} 行を展開する
    </div>
  );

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
        <div className="diff-scroll-wrapper">
          <div className="diff-card-wrapper">
            <ReactDiffViewer 
              oldValue={oldValue} 
              newValue={newValue} 
              splitView={true} 
              useDarkTheme={false}
              showDiffOnly={true}
              hideSummary={true}
              codeFoldMessageRenderer={renderFoldMessage}
            />
            {/* テーブル内の背景色（薄青・赤・緑）の上に枠線を重ねるためのオーバーレイ */}
            <div className="diff-card-borders" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
