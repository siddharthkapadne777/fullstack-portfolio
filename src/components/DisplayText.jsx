export default function DisplayText({ children }) {
  return String(children).split('g').map((part, index) => (
    <span key={index}>
      {index > 0 && <span className="display-g">g</span>}
      {part}
    </span>
  ));
}
