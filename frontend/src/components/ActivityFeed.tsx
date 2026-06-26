import { useEffect, useRef } from "react";

import ActivityCard from "./ActivityCard";
import Loader from "./Loader";
import EmptyState from "./EmptyState";

import { useActivities } from "../hooks/useActivities";
import CreateActivity from "./CreateActivity";

const ActivityFeed = () => {
  const {
    activities,
    loading,
    error,
    hasMore,
    fetchActivities,
    addActivity,
  } = useActivities();

  const loaderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (
        entries[0].isIntersecting &&
        hasMore &&
        !loading
      ) {
        fetchActivities();
      }
    });

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => observer.disconnect();
  }, [fetchActivities, hasMore, loading]);

  if (error) {
    return <h2>{error}</h2>;
  }

  if (!loading && activities.length === 0) {
    return <EmptyState />;
  }

  return (
    <>

      <CreateActivity onSubmit={addActivity} />
      {activities.map((activity) => (
        <ActivityCard
          key={activity._id}
          activity={activity}
        />
      ))}

      {loading && <Loader />}

      <div ref={loaderRef} />
    </>
  );
};

export default ActivityFeed;