'use client';

import {
  collection,
  doc,
  increment,
  limit,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';

export function toSafeFirestoreId(id: string): string {
  const sanitized = id.replace(/[^a-zA-Z0-9_-]/g, (ch) => {
    const cp = ch.codePointAt(0);
    return cp !== undefined ? `_${cp.toString(16)}` : '_';
  });
  return (sanitized || 'unknown').slice(0, 128);
}

export function getEpisodeKey(seasonNumber: number, episodeNumber: number): string {
  return `s${seasonNumber}_e${episodeNumber}`;
}

export function getEpisodeDocId(
  seriesId: string,
  seasonNumber: number,
  episodeNumber: number
): string {
  const safeSeriesId = toSafeFirestoreId(seriesId);
  const safeSeason = Math.max(1, Math.min(100, Math.floor(seasonNumber)));
  const safeEpisode = Math.max(1, Math.min(1000, Math.floor(episodeNumber)));
  return `${safeSeriesId}_s${safeSeason}_e${safeEpisode}`.slice(0, 128);
}

export function formatViewCount(count: number, language: string): string {
  const safeCount = Number.isFinite(count) && count >= 0 ? Math.floor(count) : 0;
  const locale = language === 'ar' ? 'ar-u-nu-latn' : 'en-US';
  return safeCount.toLocaleString(locale);
}

export async function recordMovieView(movieId: string): Promise<void> {
  const safeMovieId = toSafeFirestoreId(movieId);
  const path = `viewStats/${safeMovieId}`;
  const statRef = doc(db, 'viewStats', safeMovieId);

  try {
    await runTransaction(db, async (transaction) => {
      const snap = await transaction.get(statRef);
      if (!snap.exists()) {
        transaction.set(statRef, {
          contentId: safeMovieId,
          contentType: 'movie',
          views: 1,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        transaction.update(statRef, {
          views: increment(1),
          updatedAt: serverTimestamp(),
        });
      }
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function recordEpisodeView(
  seriesId: string,
  seasonNumber: number,
  episodeNumber: number
): Promise<void> {
  const safeSeriesId = toSafeFirestoreId(seriesId);
  const safeSeason = Math.max(1, Math.min(100, Math.floor(seasonNumber)));
  const safeEpisode = Math.max(1, Math.min(1000, Math.floor(episodeNumber)));
  const episodeDocId = `${safeSeriesId}_s${safeSeason}_e${safeEpisode}`.slice(0, 128);

  const seriesRef = doc(db, 'viewStats', safeSeriesId);
  const episodeRef = doc(db, 'episodeViewStats', episodeDocId);
  const path = `viewStats/${safeSeriesId},episodeViewStats/${episodeDocId}`;

  try {
    await runTransaction(db, async (transaction) => {
      const seriesSnap = await transaction.get(seriesRef);
      const episodeSnap = await transaction.get(episodeRef);

      if (!seriesSnap.exists()) {
        transaction.set(seriesRef, {
          contentId: safeSeriesId,
          contentType: 'series',
          views: 1,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        transaction.update(seriesRef, {
          views: increment(1),
          updatedAt: serverTimestamp(),
        });
      }

      if (!episodeSnap.exists()) {
        transaction.set(episodeRef, {
          seriesId: safeSeriesId,
          seasonNumber: safeSeason,
          episodeNumber: safeEpisode,
          views: 1,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        transaction.update(episodeRef, {
          views: increment(1),
          updatedAt: serverTimestamp(),
        });
      }
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function subscribeToContentViews(
  contentId: string,
  onUpdate: (views: number) => void
): () => void {
  const safeId = toSafeFirestoreId(contentId);
  const path = `viewStats/${safeId}`;
  const statRef = doc(db, 'viewStats', safeId);

  return onSnapshot(
    statRef,
    (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        const views = typeof data?.views === 'number' ? data.views : 0;
        onUpdate(views);
      } else {
        onUpdate(0);
      }
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, path);
    }
  );
}

export function subscribeToSeriesEpisodeViews(
  seriesId: string,
  onUpdate: (counts: Record<string, number>) => void
): () => void {
  const safeSeriesId = toSafeFirestoreId(seriesId);
  const path = `episodeViewStats?seriesId=${safeSeriesId}`;
  const q = query(
    collection(db, 'episodeViewStats'),
    where('seriesId', '==', safeSeriesId),
    limit(500)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const counts: Record<string, number> = {};
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        if (
          typeof data?.seasonNumber === 'number' &&
          typeof data?.episodeNumber === 'number' &&
          typeof data?.views === 'number'
        ) {
          counts[getEpisodeKey(data.seasonNumber, data.episodeNumber)] = data.views;
        }
      });
      onUpdate(counts);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}
