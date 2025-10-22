import React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';

interface NoDataAvailableProps {
  title?: string;
  message?: string;
  size?: 'small' | 'medium' | 'large';
  icon?: React.ReactNode;
}

const NoDataAvailable: React.FC<NoDataAvailableProps> = ({
  title = 'No Data Available',
  message = 'There is no data to display at this time.',
  size = 'medium',
  icon = <InsertDriveFileOutlinedIcon />
}) => {
  return (
    <NoDataContainer size={size}>
      <IconWrapper size={size}>
        {icon}
      </IconWrapper>
      <TitleText variant="h6" size={size}>
        {title}
      </TitleText>
      <MessageText variant="body1" size={size}>
        {message}
      </MessageText>
    </NoDataContainer>
  );
};

// Styled components
const NoDataContainer = styled(Box)<{ size: string }>(({ theme, size }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  padding: theme.spacing(size === 'large' ? 4 : size === 'small' ? 2 : 3),
  color: theme.palette.text.secondary,
}));

const IconWrapper = styled(Box)<{ size: string }>(({ theme, size }) => ({
  fontSize: size === 'large' ? '4rem' : size === 'small' ? '2rem' : '3rem',
  color: theme.palette.action.disabled,
  marginBottom: theme.spacing(2),
  '& svg': {
    fontSize: 'inherit',
  },
}));

const TitleText = styled(Typography)<{ size: string }>(({ size }) => ({
  fontWeight: 600,
  marginBottom: '0.5rem',
  fontSize: size === 'large' ? '1.5rem' : size === 'small' ? '1rem' : '1.25rem',
}));

const MessageText = styled(Typography)<{ size: string }>(({ theme, size }) => ({
  color: theme.palette.text.secondary,
  fontSize: size === 'large' ? '1.1rem' : size === 'small' ? '0.875rem' : '1rem',
  maxWidth: size === 'large' ? '600px' : '400px',
}));

export default NoDataAvailable;