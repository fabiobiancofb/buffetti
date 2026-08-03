// oxlint-disable no-nested-ternary
import type { FallbackRender } from '@sentry/react';

import { Box, Button, Text, Title } from '@mantine/core';
import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import { ZodError } from 'zod';

import { env } from '@/config/env';
import { isHttpError, showNotification } from '@/utils';

const ErrorPage: FallbackRender = ({ error, resetError }) => {
  const navigate = useNavigate();
  const hasHandledServerError = useRef(false);

  const statusCode = isHttpError(error) ? error.response?.status : undefined;

  const isServerError = statusCode === 500;

  const message =
    env.VITE_APP_ENVIRONMENT === 'production'
      ? "Se l'errore persiste, contatta l'assistenza"
      : error instanceof ZodError
        ? error.issues.map((issue) => issue.message).join(', ')
        : (error as Error).message;

  useEffect(() => {
    if (!isServerError || hasHandledServerError.current) {
      return;
    }

    hasHandledServerError.current = true;
    showNotification('error', {
      title: 'Errore interno',
      message: 'Si e verificato un errore interno. Riprova.',
    });
    resetError();
  }, [resetError, isServerError]);

  if (isServerError) {
    return <></>;
  }

  return (
    <Box
      w="100%"
      h="100dvh"
      bg="bgDefault"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
      }}
    >
      <Title order={1} c="textTitle">
        Ops, c&apos;è stato un errore
      </Title>
      <Text c="textDefault">{message}</Text>
      <Button
        onClick={() => {
          resetError();
          navigate('/');
        }}
      >
        Torna a home
      </Button>
    </Box>
  );
};

export default ErrorPage;
