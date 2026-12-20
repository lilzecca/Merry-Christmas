import './TreeSelector.css'

export default function TreeSelector({ value, onChange }) {
  return (
    <div className="tree-selector" role="group" aria-label="选择圣诞树样式">
      <span className="tree-selector-label">圣诞树样式</span>
      <div className="tree-selector-options">
        <button
          type="button"
          className={`tree-selector-option ${value === 'classic' ? 'active' : ''}`}
          onClick={() => onChange('classic')}
          aria-pressed={value === 'classic'}
        >
          经典圣诞树
        </button>
        <button
          type="button"
          className={`tree-selector-option ${value === 'particle' ? 'active' : ''}`}
          onClick={() => onChange('particle')}
          aria-pressed={value === 'particle'}
        >
          3D 粒子圣诞树
        </button>
      </div>
    </div>
  )
}
