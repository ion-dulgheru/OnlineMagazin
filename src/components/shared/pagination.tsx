'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '../ui/button';
import { formUrlQuery } from '@/lib/utils';
import next from 'next/dist/server/next';

type PaginationProps = {
  page: number | string;
  totalPages: number;
  urlParamName?: string;
};
export default function Pagination({ page, totalPages, urlParamName }: PaginationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  return (
    <div className='flex gap-2'>
      <Button
        size='lg'
        variant='outline'
        className='w-28'
        disabled={Number(page) <= 1}
      >
        Previous
      </Button>
      <Button
        size='lg'
        variant='outline'
        className='w-28'
        disabled={Number(page) >= totalPages}
      >
        Next
      </Button>
    </div>
  );
};

