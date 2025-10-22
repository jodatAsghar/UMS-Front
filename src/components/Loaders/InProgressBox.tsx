import React from 'react';
import '../../styles/_inProgress.scss'

interface InProgressBoxProps {
  title?: string;
  message?: string;
  size?: 'small' | 'medium' | 'large';
}

const InProgressBox: React.FC<InProgressBoxProps> = ({
  title = 'In Progress',
  message = 'This content is currently being worked on.',
  size = 'medium'
}) => {
  return (
    <div className={`in-progress-box ${size}`}>
      <div className="in-progress-content">
        <h3 className="in-progress-title">{title}</h3>
        <p className="in-progress-message">{message}</p>
        <div className="in-progress-spinner"></div>
      </div>
    </div>
  );
};

export default InProgressBox;