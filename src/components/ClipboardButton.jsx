import { useState } from "react";
import { FaCopy, FaCheck } from "react-icons/fa";
import { copyToClipboard } from "../utils/copyToClipboard";

const ClipboardButton = ({ textToCopy, label = "Copy JSON" }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    if (!textToCopy) return;

    const text =
      typeof textToCopy === "object"
        ? JSON.stringify(textToCopy, null, 2)
        : textToCopy;

    const success = await copyToClipboard(text);

    if (success) {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={`
        flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
        ${
          isCopied
            ? "bg-green-600 text-white hover:bg-green-700"
            : "bg-purple-600 text-white hover:bg-purple-700"
        }
      `}
      type="button"
    >
      {isCopied ? (
        <FaCheck className="w-4 h-4" />
      ) : (
        <FaCopy className="w-4 h-4" />
      )}
      <span>{isCopied ? "Copied!" : label}</span>
    </button>
  );
};

export default ClipboardButton;
