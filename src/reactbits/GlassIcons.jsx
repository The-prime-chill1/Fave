import './GlassIcons.css';

// Fave palette — rose gold, burgundy, warm gold, soft pink, cream, deep wine
const gradientMapping = {
  rose: 'linear-gradient(hsl(350, 55%, 62%), hsl(345, 45%, 48%))',
  burgundy: 'linear-gradient(hsl(345, 55%, 30%), hsl(340, 50%, 18%))',
  gold: 'linear-gradient(hsl(38, 65%, 58%), hsl(28, 60%, 46%))',
  pink: 'linear-gradient(hsl(346, 70%, 82%), hsl(340, 55%, 68%))',
  cream: 'linear-gradient(hsl(36, 45%, 88%), hsl(30, 35%, 74%))',
  wine: 'linear-gradient(hsl(335, 60%, 40%), hsl(345, 55%, 24%))'
};

// items: { icon, color, label, onClick?, customClass? }
const GlassIcons = ({ items, className }) => {
  const getBackgroundStyle = color => {
    if (gradientMapping[color]) {
      return { background: gradientMapping[color] };
    }
    return { background: color };
  };

  return (
    <div className={`fave-icon-btns ${className || ''}`}>
      {items.map((item, index) => (
        <button
          key={index}
          className={`fave-icon-btn ${item.customClass || ''}`}
          aria-label={item.label}
          type="button"
          onClick={item.onClick}
        >
          <span className="fave-icon-btn__back" style={getBackgroundStyle(item.color)}></span>
          <span className="fave-icon-btn__front">
            <span className="fave-icon-btn__icon" aria-hidden="true">
              {item.icon}
            </span>
          </span>
          <span className="fave-icon-btn__label">{item.label}</span>
        </button>
      ))}
    </div>
  );
};

export default GlassIcons;
