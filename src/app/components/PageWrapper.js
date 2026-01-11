export default function PageWrapper({ title, subtitle, children, image }) {
  return (
    <div className="space-y-8">

      {/* Page Header */}
      <div className="flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8 rounded-2xl shadow">
        <div>
          <h1 className="text-3xl font-bold mb-2">
            {title}
          </h1>
          <p className="text-blue-100">
            {subtitle}
          </p>
        </div>

        {image && (
          <img
            src={image}
            alt="page illustration"
            className="w-52 mt-6 md:mt-0"
          />
        )}
      </div>

      {/* Page Content */}
      <div>{children}</div>

    </div>
  );
}
