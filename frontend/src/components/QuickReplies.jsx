function QuickReplies({ onSelect }) {
  return (
    <div className="quick-replies">
      <button onClick={() => onSelect("Pricing")}>Pricing</button>
      <button onClick={() => onSelect("Product Info")}>Product Info</button>
      <button onClick={() => onSelect("Support")}>Support</button>
    </div>
  );
}

export default QuickReplies;
