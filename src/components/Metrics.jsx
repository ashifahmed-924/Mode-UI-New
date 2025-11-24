const metrics = [
  {
    value: "2 Million",
    label: "Customers",
    description: "consectetur adipiscing elit, sed do eiusmod tempor incididunt ut",
    valueColor: "text-primary",
  },
  {
    value: "1K",
    label: "Downloads",
    description: "consectetur adipiscing elit, sed do eiusmod tempor incididunt ut",
    valueColor: "text-primary",
  },
  {
    value: "$73 Million",
    label: "Transaction",
    description: "consectetur adipiscing elit, sed do eiusmod tempor incididunt ut",
    valueColor: "text-primary",
  },
  {
    value: "2.0",
    label: "Latest Version",
    description: "consectetur adipiscing elit, sed do eiusmod tempor incididunt ut",
    valueColor: "text-primary-dark",
  },
];

export default function Metrics() {
  return (
    <section className="w-full bg-white py-8 px-4 md:px-8 lg:px-16 flex justify-center">
      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-4 gap-12 max-w-6xl text-center w-full">
        {metrics.map((metric, index) => (
          <div key={index} className="flex flex-col items-center">
            <h2 className={`text-4xl font-medium ${metric.valueColor}`}>
              {metric.value}
            </h2>
            <p className="mt-2 text-base font-semibold text-black50">
              {metric.label}
            </p>
            <p className="mt-2 text-sm text-lightgray2 leading-relaxed w-[260px]">
              <span className="whitespace-nowrap">
                consectetur adipiscing elit, sed
              </span>
              <br />
              <span className="whitespace-nowrap">
                {metric.description.replace("consectetur adipiscing elit, sed ", "")}
              </span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

