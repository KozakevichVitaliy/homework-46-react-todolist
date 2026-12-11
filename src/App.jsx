import { useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import { AppBar, Button, Container, IconButton, Input, InputAdornment, List, ListItem, ListItemText, Paper, Toolbar, Typography } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';

const getStoredTodos = () => {
  const storedTodos = localStorage.getItem('todos')
  return storedTodos ? JSON.parse(storedTodos) : []
}

function App() {
  const [title, setTitle] = useState('My App')
  const [todos, setTodos] = useState(getStoredTodos)

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const handleSubmit = (event) => {
    event.preventDefault()
    event.currentTarget.reset()
    if (!title.trim()) return

    const newTodo = {
      id: Math.random().toString(36).substr(2, 9),
      title: title,
      completed: false,
    }
    setTodos((prevTodos) => [...prevTodos, newTodo])
  }

  const handleInputChange = (event) => {
    setTitle(event.target.value)
  }

  const handleDelete = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id))
  }

  return (
    <Box 
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
      }}>
      <AppBar position="static">
        <Toolbar>
          
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Todo App
          </Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="sm" sx={{ py: 4 }}>
        <Paper elevation={3} component="form" sx={{ p: 2 }} onSubmit={handleSubmit}>
          <Input
            fullWidth
            label="Add a new todo"
            variant="outlined"
            placeholder="Add a new todo"
            onChange={handleInputChange}
            endAdornment={
              <InputAdornment position="end">
                <Button type="submit" variant="contained" sx={{ ml: 2 }}>
                  Add todo
                </Button>
              </InputAdornment>
            }
          />
        </Paper>
        <Paper elevation={3}>
          <List>
            {todos.map((todo) => (
              <ListItem 
                key={todo.id}
                secondaryAction={
                    <IconButton edge="end" aria-label="delete" onClick={() => handleDelete(todo.id)}>
                      <DeleteIcon />
                    </IconButton>  
                }>
                <ListItemText primary={todo.title} />
              </ListItem>
            ))}
          </List>
        </Paper>
      </Container>
    </Box>
  )
}

export default App
