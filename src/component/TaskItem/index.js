import './index.css'

const TaskItem = props => {
  const {details} = props
  const {tagInput, taskInput} = details

  return (
    <li className="task-list">
      <p className="task-heading">{taskInput}</p>
      <p className="para">{tagInput}</p>
    </li>
  )
}

export default TaskItem
