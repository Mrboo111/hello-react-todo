// src/Counter.jsx
import { useState } from 'react' // 状態管理のためのツールを読み込む

function Counter() {
  // count: 現在の数字, setCount: 数字を更新するための関数
  // useState(0) の 0 は初期値です
  const [count, setCount] = useState(0)

  return (
    <div style={{ 
      marginTop: '20px', 
      padding: '15px', 
      border: '1px dashed #646cff',
      textAlign: 'center'
    }}>
      <p>現在のカウント: <strong>{count}</strong></p>
      
      {/* ボタンを押した時に setCount を使って count を +1 する */}
      <button onClick={() => setCount(count + 1)}>
        プラス 1
      </button>
      
      {/* おまけ：マイナスボタンも作ってみましょう */}
      <button onClick={() => setCount(count - 1)} style={{ marginLeft: '10px' }}>
        マイナス 1
      </button>
    </div>
  )
}

export default Counter