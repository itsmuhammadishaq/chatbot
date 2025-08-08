import type { BadgeProps } from '@mui/material/Badge';

import type { IDateValue } from './common';

// ----------------------------------------------------------------------

export type IChatAttachment = {
  name: string;
  size: number;
  type: string;
  path: string;
  preview: string;
  createdAt: IDateValue;
  modifiedAt: IDateValue;
};

export type IChatMessage = {
  uid: string;
  body: string;
  senderId: string;
  contentType: string;
  createdAt: IDateValue;
  attachments: IChatAttachment[];
};

export interface IChatConversat {
  id?: string;
  participants: string[];
  lastMessage?: string;
  updatedAt?: any;

  displayname?: string;
}

export type IChatParticipant = {
  displayName: string;
  email: string;
  status: string;
  uid: string;
  address: string;
  phoneNumber: string;
};
export type IChatPart = {
  uid: string;
};
export type IChatUser = {
  displayName: string;
  email: string;
  status: string;
  uid: string;
};
export interface IMessage {
  id: string;
  content: string;
  senderId: string;
  createdAt: Date;
}

export type IChatConversation = {
  uid: string;
  type: string;
  unreadCount: number;
  messages: IChatMessage[];
  participants: IChatPart[];
};

export type IChatConversations = {
  allIds: string[];
  byId: Record<string, IChatConversation>;
};
