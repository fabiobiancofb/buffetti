import i18n from 'i18next';

import { showNotification } from '@/utils/notifications';

const t = i18n.t as unknown as (key: string) => string;

const getAlreadyDeletedKeys = (path: string) => {
  if (path.startsWith('/v1/collaborators/')) {
    return {
      title: 'collaborator.notifications.alreadyDeleted',
      message: 'collaborator.notifications.alreadyDeletedMessage',
    };
  }

  if (path.startsWith('/v1/users/')) {
    return {
      title: 'user.notifications.alreadyDeleted',
      message: 'user.notifications.alreadyDeletedMessage',
    };
  }

  if (path.startsWith('/v1/courses/models/')) {
    return {
      title: 'course.model.delete.alreadyDeleted.title',
      message: 'course.model.delete.alreadyDeleted.message',
    };
  }

  if (path.startsWith('/v1/courses/')) {
    return {
      title: 'course.notifications.alreadyDeleted',
      message: 'course.notifications.alreadyDeletedMessage',
    };
  }

  if (path.startsWith('/v1/activities/')) {
    return {
      title: 'activity.notifications.alreadyDeleted',
      message: 'activity.notifications.alreadyDeletedMessage',
    };
  }

  if (path.startsWith('/v1/settings/')) {
    return {
      title: 'settings.alreadyDeleted.title',
      message: 'settings.alreadyDeleted.message',
    };
  }

  return {
    title: 'common.dataDeleted.alreadyDeletedTitle',
    message: 'common.dataDeleted.alreadyDeletedMessage',
  };
};

export const showAlreadyDeletedNotification = (path: string): void => {
  const keys = getAlreadyDeletedKeys(path);

  showNotification('warning', {
    title: t(keys.title),
    message: t(keys.message),
  });
};
