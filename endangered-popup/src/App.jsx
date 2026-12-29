import { useState } from 'react'
import { SPECIES, STEPS } from './data/species'
import StepBar from './components/StepBar'
import ExploreStep from './components/ExploreStep'
import SketchStep from './components/SketchStep'
import PopupBookStep from './components/PopupBookStep'
import ExhibitionStep from './components/ExhibitionStep'
import { playClick } from './utils/sfx'
import './App.css'

export default function App() {
  const [currentStep, setCurrentStep] = useState(STEPS[0].id)

  // 공통 학습 게임 상태
  const [selectedSpeciesId, setSelectedSpeciesId] = useState(SPECIES[0].id)
  const [foundArtClues, setFoundArtClues] = useState([])
  const [sketchDataUrl, setSketchDataUrl] = useState(null)
  const [popupItems, setPopupItems] = useState([])
  const [slogan, setSlogan] = useState('')
  const [signatures, setSignatures] = useState([])

  const selectedSpecies =
    SPECIES.find((item) => item.id === selectedSpeciesId) ?? SPECIES[0]

  const handleSelectStep = (stepId) => {
    playClick()
    setCurrentStep(stepId)
  }

  const handleRestart = () => {
    playClick()
    setSelectedSpeciesId(SPECIES[0].id)
    setFoundArtClues([])
    setSketchDataUrl(null)
    setPopupItems([])
    setSlogan('')
    setSignatures([])
    setCurrentStep(STEPS[0].id)
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 'explore':
        return (
          <ExploreStep
            speciesList={SPECIES}
            selectedSpeciesId={selectedSpeciesId}
            onSelectSpecies={setSelectedSpeciesId}
            foundArtClues={foundArtClues}
            onChangeFoundArtClues={setFoundArtClues}
            onNextStep={() => setCurrentStep('sketch')}
          />
        )
      case 'sketch':
        return (
          <SketchStep
            selectedSpecies={selectedSpecies}
            foundArtClues={foundArtClues}
            sketchDataUrl={sketchDataUrl}
            onChangeSketchDataUrl={setSketchDataUrl}
            onNextStep={() => setCurrentStep('popup')}
          />
        )
      case 'popup':
        return (
          <PopupBookStep
            selectedSpecies={selectedSpecies}
            sketchDataUrl={sketchDataUrl}
            popupItems={popupItems}
            onChangePopupItems={setPopupItems}
            onNextStep={() => setCurrentStep('exhibit')}
          />
        )
      case 'exhibit':
        return (
          <ExhibitionStep
            selectedSpecies={selectedSpecies}
            sketchDataUrl={sketchDataUrl}
            popupItems={popupItems}
            slogan={slogan}
            onChangeSlogan={setSlogan}
            signatures={signatures}
            onChangeSignatures={setSignatures}
            onRestart={handleRestart}
          />
        )
      default:
        return null
    }
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header__inner">
          <div className="app-header__title-group">
            <span className="app-header__meta">4학년 미술 학습 게임</span>
            <h1 className="app-header__title">움직이는 멸종 위기 팝업 도감</h1>
          </div>
          <StepBar
            steps={STEPS}
            currentStep={currentStep}
            onSelectStep={handleSelectStep}
          />
        </div>
      </header>

      <main className="app-main">
        <div className="stage-frame">{renderStepContent()}</div>
      </main>
    </div>
  )
}
