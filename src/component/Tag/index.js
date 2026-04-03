import './index.css'

const Tag = props => {
  const {details, onChnageButton} = props
  const {displayText, optionId} = details

  const onChangeTagItem = () => {
    onChnageButton(optionId)
  }

  return (
    <li className="list">
      <button className="tag-button" type="button" onClick={onChangeTagItem}>
        {displayText}
      </button>
    </li>
  )
}
export default Tag
