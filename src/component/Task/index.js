import {Component} from 'react'
import {v4} from 'uuid'
import Tag from '../Tag'
import TaskItem from '../TaskItem'
import './index.css'

const tagsList = [
  {
    optionId: 'HEALTH',
    displayText: 'Health',
  },
  {
    optionId: 'EDUCATION',
    displayText: 'Education',
  },
  {
    optionId: 'ENTERTAINMENT',
    displayText: 'Entertainment',
  },
  {
    optionId: 'SPORTS',
    displayText: 'Sports',
  },
  {
    optionId: 'TRAVEL',
    displayText: 'Travel',
  },
  {
    optionId: 'OTHERS',
    displayText: 'Others',
  },
]

class Task extends Component {
  state = {
    data: [],
    tagInput: tagsList[0].optionId,
    taskInput: '',
    activeTab: '',
  }

  onChangeTask = event => {
    this.setState({taskInput: event.target.value})
  }

  onChanegTag = event => {
    this.setState({tagInput: event.target.value})
  }

  onSubmit = event => {
    event.preventDefault()
    const {tagInput, taskInput} = this.state
    if (taskInput !== '') {
      const newDaata = {
        id: v4(),
        tagInput,
        taskInput,
      }
      this.setState(prev => ({
        data: [...prev.data, newDaata],
        tagInput: tagsList[0].optionId,
        taskInput: '',
      }))
    }
  }

  onChnageButton = id => {
    this.setState(prev => ({activeTab: prev.activeTab === id ? '' : id}))
  }

  getFilteredData = () => {
    const {activeTab, data} = this.state

    const filteredList = data.filter(each => each.tagInput.includes(activeTab))

    return filteredList
  }

  render() {
    const {taskInput, tagInput} = this.state

    const filteredData = this.getFilteredData()

    return (
      <div className="main-container">
        <form className="form-container" onSubmit={this.onSubmit}>
          <h1 className="heading">Create a task!</h1>
          <label htmlFor="task" className="label">
            Task
          </label>
          <input
            id="task"
            type="text"
            className="input"
            placeholder="Enter the task here"
            onChange={this.onChangeTask}
            value={taskInput}
          />
          <label htmlFor="tag" className="label">
            Tags
          </label>
          <select
            id="tag"
            className="select"
            value={tagInput}
            onChange={this.onChanegTag}
          >
            {tagsList.map(each => (
              <option key={each.optionId} value={each.optionId}>
                {each.displayText}
              </option>
            ))}
          </select>
          <button className="button" type="submit">
            Add Task
          </button>
        </form>
        <div className="tags-taskitem-container">
          <div className="tags-container">
            <h1 className="tag-heading">Tags</h1>
            <ul className="unorder">
              {tagsList.map(each => (
                <Tag
                  details={each}
                  key={each.optionId}
                  onChnageButton={this.onChnageButton}
                />
              ))}
            </ul>
          </div>
          <div className="tags-container">
            <h1 className="tag-heading">Tasks</h1>
            {filteredData.length > 0 ? (
              <ul className="task-unorder ">
                {filteredData.map(each => (
                  <TaskItem details={each} key={each.tagInput} />
                ))}
              </ul>
            ) : (
              <p className="tag-heading">No Tasks Added Yet!</p>
            )}
          </div>
        </div>
      </div>
    )
  }
}

export default Task
