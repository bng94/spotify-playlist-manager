const BackPlaylistButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="backBtn"
      aria-label="Back to all playlists"
    >
      <svg
        className="backBtnIcon"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20 12H4M10 6l-6 6 6 6" />
      </svg>
      Back to playlists
    </button>
  );
};



export default BackPlaylistButton;
