export default function Footer() {
  return (
    <footer className="bg-gray-950 py-6 text-center border-t border-gray-800">
      <p className="text-gray-400">
        © {new Date().getFullYear()} Sudheesh Madathil. All rights reserved.
      </p>
      <p className="text-blue-400 mt-2">
        Built with ❤️ using React & Tailwind CSS
      </p>
    </footer>
  );
}
