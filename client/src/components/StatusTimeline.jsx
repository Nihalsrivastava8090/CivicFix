function StatusTimeline({ status }) {
  const steps = ["Pending", "In Progress", "Resolved"];

  return (
    <div className="flex gap-3 mt-3">
      {steps.map((step) => (
        <span
          key={step}
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            step === status
              ? "bg-emerald-500 text-white"
              : "bg-slate-700 text-gray-300"
          }`}
        >
          {step}
        </span>
      ))}
    </div>
  );
}

export default StatusTimeline;
