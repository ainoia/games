export default function StepBar({ steps, currentStep, onSelectStep }) {
  const activeIndex = steps.findIndex((step) => step.id === currentStep)

  return (
    <nav className="step-bar" aria-label="진행 단계">
      <ol className="step-bar__list">
        {steps.map((step, index) => {
          const isActive = step.id === currentStep
          const isCompleted = index < activeIndex

          return (
            <li
              key={step.id}
              className={`step-bar__item${isActive ? ' is-active' : ''}${
                isCompleted ? ' is-completed' : ''
              }`}
            >
              <button
                id={`step-tab-${step.id}`}
                type="button"
                className="step-bar__button"
                aria-current={isActive ? 'step' : undefined}
                onClick={() => onSelectStep(step.id)}
              >
                <span className="step-bar__number" aria-hidden="true">
                  {step.number}
                </span>
                <span className="step-bar__label">
                  <span className="sr-only">{step.number}. </span>
                  {step.label}
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
