const Contact = () => {
  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">Get in Touch</h1>
      <p className="text-lg text-gray-800 mb-6">
        I'm always open to discussing new projects, collaborations, or freelance opportunities.
        Feel free to reach out — I’d love to hear from you!
      </p>

      <div className="space-y-4 text-gray-700">
        <p>
          📧 <span className="font-semibold">Email:</span>{' '}
          <a href="mailto:your.email@example.com" className="text-blue-500 underline">
            banupraveena21@gmail.com
          </a>
        </p>
        <p>
          💼 <span className="font-semibold">LinkedIn:</span>{' '}
          <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">
            linkedin.com/in/banupraveena21
          </a>
        </p>
        <p>
          💻 <span className="font-semibold">GitHub:</span>{' '}
          <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">
            github.com/banupraveena21
          </a>
        </p>
      </div>

      <p className="mt-8 text-sm text-gray-500">
        I usually respond within 24–48 hours.
      </p>
    </div>
  );
};

export default Contact;
