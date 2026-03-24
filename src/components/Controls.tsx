import React from 'react';

interface ControlsProps {
  isPlaying: boolean;
  isDone: boolean;
  onGenerate: () => void;
  onPlayPause: () => void;
  onStep: () => void;
  onReset: () => void;
}

const Controls: React.FC<ControlsProps> = ({
  isPlaying,
  isDone,
  onGenerate,
  onPlayPause,
  onStep,
  onReset,
}) => {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <Button onClick={onGenerate} variant="secondary" title="Generate new random array">
        <ShuffleIcon />
        Generate
      </Button>

      <Button
        onClick={onPlayPause}
        variant="primary"
        disabled={isDone}
        title={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
        {isPlaying ? 'Pause' : 'Play'}
      </Button>

      <Button
        onClick={onStep}
        variant="secondary"
        disabled={isPlaying || isDone}
        title="Step forward one comparison"
      >
        <StepIcon />
        Step
      </Button>

      <Button onClick={onReset} variant="secondary" title="Reset to initial array">
        <ResetIcon />
        Reset
      </Button>
    </div>
  );
};

interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant: 'primary' | 'secondary';
  disabled?: boolean;
  title?: string;
}

const Button: React.FC<ButtonProps> = ({ onClick, children, variant, disabled, title }) => {
  const base =
    'inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all disabled:opacity-40 disabled:cursor-not-allowed';
  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-500 text-white',
    secondary: 'bg-slate-700 hover:bg-slate-600 text-slate-200',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`${base} ${variants[variant]}`}
    >
      {children}
    </button>
  );
};

const PlayIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const PauseIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
  </svg>
);

const StepIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 18l8.5-6L6 6v12zm2-8.14L11.03 12 8 14.14V9.86zM16 6h2v12h-2z" />
  </svg>
);

const ResetIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
  </svg>
);

const ShuffleIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z" />
  </svg>
);

export default Controls;
