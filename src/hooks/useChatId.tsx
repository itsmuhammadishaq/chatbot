
'use client';

import { useSearchParams } from 'next/navigation';

export const useChatId = () => {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  return id;
};
