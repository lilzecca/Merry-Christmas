import './ChristmasGifts.css'

const ChristmasGifts = ({ lightsOn = true }) => (
  <div className={`gift-display ${lightsOn ? 'lights-on' : 'lights-off'}`} aria-hidden="true">
    <div className="gift-box gift-box--red gift-box--left">
      <span className="gift-lid" />
      <span className="gift-ribbon gift-ribbon--vertical" />
      <span className="gift-bow"><i /></span>
      <span className="gift-light-wire" />
    </div>

    <div className="gift-box gift-box--gold gift-box--right">
      <span className="gift-lid" />
      <span className="gift-ribbon gift-ribbon--vertical" />
      <span className="gift-bow"><i /></span>
      <span className="gift-light-wire" />
    </div>
  </div>
)

export default ChristmasGifts
