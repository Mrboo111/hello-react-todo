import { useState, useEffect } from 'react'

function App() {
  // 1. 初期値の中で localStorage を見に行く（読み込み）
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('my-todos')
    return savedTodos ? JSON.parse(savedTodos) : []
  })
  
  const [inputValue, setInputValue] = useState('')

  // 2. 保存だけ useEffect で行う（todosが変わるたびに実行）
  useEffect(() => {
    localStorage.setItem('my-todos', JSON.stringify(todos))
  }, [todos])

  // 追加ボタンが押された時の処理
  const addTodo = (e) => {
    e.preventDefault() // ページのリロードを防ぐ
    if (inputValue.trim() === '') return // 空っぽなら何もしない

    // 新しいTODOを追加（元の配列をコピーして、新しい要素を足した「新しい配列」を作る）
    setTodos([...todos, { id: crypto.randomUUID(), text: inputValue }])
    setInputValue('') // 入力欄をリセット
  }

  // 削除ボタンが押された時の処理
  const deleteTodo = (id) => {
    // 指定したID以外のTODOだけを残す（フィルタリング）
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const fetchTodos = async () => {
  try {
    // 外部サーバーからTODOを5件だけ取ってくる
    const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
    const data = await response.json();
    
    // 取得したデータを、今のTODOリストの先頭に追加する
    const apiTodos = data.map(item => ({
      id: crypto.randomUUID(), // IDを新しく振り直す
      text: `【API】${item.title}`,
      completed: item.completed
    }));
    
    setTodos([...apiTodos, ...todos]);
  } catch (error) {
    console.error("データの取得に失敗しました", error);
  }
};

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', textAlign: 'center' }}>
      <h1>TODOアプリ</h1>

{/* サンプル取得ボタン */}
<button 
  onClick={fetchTodos} 
  style={{ marginBottom: '20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', padding: '10px', borderRadius: '5px', cursor: 'pointer' }}
>
  ネットからサンプルを取得
</button>
      
      {/* 入力エリア */}
      <form onSubmit={addTodo}>
        <input 
          type="text" 
          value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)} 
          placeholder="タスクを入力..."
          style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
        />
        <button type="submit" style={{ marginLeft: '5px', padding: '8px' }}>追加</button>
      </form>

      {/* リスト表示エリア */}
      <ul style={{ listStyle: 'none', padding: 0, marginTop: '20px' }}>
        {todos.map((todo) => (
          <li key={todo.id} style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            padding: '10px', 
            borderBottom: '1px solid #eee' 
          }}>
            {todo.text}
            <button onClick={() => deleteTodo(todo.id)} style={{ color: 'red', border: 'none', cursor: 'pointer' }}>
              削除
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App