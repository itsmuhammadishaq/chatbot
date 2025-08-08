import type { IChatConversation, IChatUser } from 'src/types/chat';

import { useCallback, startTransition } from 'react';

import Box from '@mui/material/Box';
import Badge from '@mui/material/Badge';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import AvatarGroup from '@mui/material/AvatarGroup';
import ListItemText from '@mui/material/ListItemText';
import useMediaQuery from '@mui/material/useMediaQuery';
import ListItemButton from '@mui/material/ListItemButton';

import { paths } from 'src/routes/paths';

import { fToNow } from 'src/utils/format-time';



import { getNavItem } from './utils/get-nav-item';
import useGetUsers from 'src/hooks/useGetUsers';
import { Tooltip } from '@mui/material';
import { useRouter } from 'next/navigation';

// ----------------------------------------------------------------------

type Props = {
  selected: boolean;
  user: IChatUser;

  collapse: boolean;
  onCloseMobile: () => void;
 
};

export function ChatNavItem({
  selected,
 
  user,
  

  onCloseMobile,
}: Props) {
  
  const router = useRouter();


  const handleClick = (uid: string) => {
    console.log(uid, 'uid');
    router.push(`${paths.dashboard.chat}?id=${uid}`);
  };

  const renderSingle = () => (
    <Badge variant={user?.status} badgeContent="">
      <Avatar
        alt={user?.displayName}
        src={user?.avatarUrl}
        sx={{ width: 48, height: 48, cursor: 'pointer' }}
        onClick={() => handleClick(user.uid)}
      />
    </Badge>
  );

  return (
    <Box component="li" sx={{ display: 'flex' }}>
      <ListItemButton
        
        onClick={() => handleClick(user.uid)}
        sx={{
          py: 1.5,
          px: 2.5,
          gap: 2,
          ...(selected && { bgcolor: 'action.selected' }),
        }}
      >
      
        {renderSingle()}
        

       
        <ListItemText
          sx={{ padding: '6px' }}
          primary={user.displayName}
          secondary={user.email}
          slotProps={{
            primary: { noWrap: true, marginLeft: '9px' },
            secondary: {
              noWrap: true,
              sx: {
                color: 'text.primary',
                fontWeight: 'fontWeightSemiBold',
                marginLeft: '9px',
              },
            },
          }}
        />

       
     
      </ListItemButton>
    </Box>
  );
}
