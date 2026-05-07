const SlotCard = ({ slot, onSelect, selected }) => {
  const available = slot.totalCapacity - slot.bookedCount;
  const isFull = available <= 0;
  const isLow = available > 0 && available <= 5;

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });
  };

  return (
    <button
      onClick={() => !isFull && onSelect(slot)}
      disabled={isFull}
      className={`relative p-4 rounded-xl border transition-all duration-300 text-left w-full ${
        isFull
          ? 'bg-[#EFE9E3]/50 border-[#D9CFC7] opacity-50 cursor-not-allowed'
          : selected?._id === slot._id
          ? 'bg-[#C9B59C]/10 border-[#C9B59C] shadow-lg shadow-[#C9B59C]/10'
          : 'bg-white border-[#D9CFC7] hover:border-[#C9B59C]/50 hover:bg-[#EFE9E3]/50'
      }`}
    >
      {selected?._id === slot._id && (
        <div className="absolute top-2 right-2">
          <span className="flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C9B59C] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#B09A7E]"></span>
          </span>
        </div>
      )}

      <div className="text-xs text-[#8B7D6F] mb-1">{formatDate(slot.date)}</div>
      <div className="text-[#2D2417] font-semibold text-sm">
        {slot.startTime} – {slot.endTime}
      </div>
      <div className="mt-2 flex items-center justify-between">
        <span
          className={`text-xs font-medium px-2 py-0.5 rounded-full ${
            isFull
              ? 'bg-red-100 text-red-600'
              : isLow
              ? 'bg-amber-100 text-amber-700'
              : 'bg-green-100 text-green-700'
          }`}
        >
          {isFull ? 'Sold Out' : `${available} left`}
        </span>
      </div>
    </button>
  );
};

export default SlotCard;
