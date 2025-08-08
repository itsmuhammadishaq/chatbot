import type { IChatParticipant, IChatConversations } from 'src/types/chat';

import { useMemo, useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import useMediaQuery from '@mui/material/useMediaQuery';
import InputAdornment from '@mui/material/InputAdornment';
import ClickAwayListener from '@mui/material/ClickAwayListener';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { today } from 'src/utils/format-time';

import { createConversation } from 'src/actions/chat';

import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';

import { ToggleButton } from './styles';
import { ChatNavItem } from './chat-nav-item';
import { ChatNavAccount } from './chat-nav-account';
import { ChatNavItemSkeleton } from './chat-skeleton';
import { ChatNavSearchResults } from './chat-nav-search-results';
import { initialConversation } from './utils/initial-conversation';

import type { UseNavCollapseReturn } from './hooks/use-collapse-nav';

// ----------------------------------------------------------------------

const NAV_WIDTH = 320;

const NAV_COLLAPSE_WIDTH = 96;

type Props = {
  
  selectedConversationId: string;
  contacts: any[];
  collapseNav: UseNavCollapseReturn;
  
};

export function ChatNav({
  
  contacts,
  collapseNav,

  selectedConversationId,
}: Props) {
 

  const {
    openMobile,
    onOpenMobile,
    onCloseMobile,
    
    collapseDesktop,
   
  } = collapseNav;

  const renderLoading = () => <ChatNavItemSkeleton />;

  const renderList = () => (
    <nav>
      <Box component="ul">
        {contacts.map((user, index) => (
          <ChatNavItem
            key={index}
            user={user}
            collapse={collapseDesktop}
            selected={user.uid === selectedConversationId}
            onCloseMobile={onCloseMobile}
          />
        ))}
      </Box>
    </nav>
  );

 
  //   <ClickAwayListener
  //   onClickAway={handleClickAwaySearch}>
  //     <TextField
  //       fullWidth
  //       value={searchContacts.query}
  //       onChange={(event) => handleSearchContacts(event.target.value)}
  //       placeholder="Search contacts..."
  //       slotProps={{
  //         input: {
  //           startAdornment: (
  //             <InputAdornment position="start">
  //               <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
  //             </InputAdornment>
  //           ),
  //         },
  //       }}
  //       sx={{ mt: 2.5 }}
  //     />
  //   </ClickAwayListener>
  // );

  const renderContent = () => (
    <>
      <Box
        sx={{
          pt: 2.5,
          px: 2.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {!collapseDesktop && (
          <>
            <ChatNavAccount />
            <Box sx={{ flexGrow: 1 }} />
          </>
        )}

      
      </Box>

      
      <Scrollbar sx={{ pb: 1 }}>{renderList()}</Scrollbar>

      
    </>
  );

  return (
    <>
      <ToggleButton onClick={onOpenMobile} sx={{ display: { md: 'none' } }}>
        <Iconify width={16} icon="solar:users-group-rounded-bold" />
      </ToggleButton>

      <Box
        sx={[
          (theme) => ({
            minHeight: 0,
            flex: '1 1 auto',
            width: NAV_WIDTH,
            flexDirection: 'column',
            display: { xs: 'none', md: 'flex' },
            borderRight: `solid 1px ${theme.vars.palette.divider}`,
            transition: theme.transitions.create(['width'], {
              duration: theme.transitions.duration.shorter,
            }),
            ...(collapseDesktop && { width: NAV_COLLAPSE_WIDTH }),
          }),
        ]}
      >
        {renderContent()}
      </Box>

      <Drawer
        open={openMobile}
        onClose={onCloseMobile}
        slotProps={{
          backdrop: { invisible: true },
          paper: { sx: { width: NAV_WIDTH } },
        }}
      >
        {renderContent()}
      </Drawer>
    </>
  );
}
