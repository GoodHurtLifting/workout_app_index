-- READ ONLY, prepared; not executed. Aggregate results only. Dry-run and cap bytes.
-- DS_START_DATE/DS_END_DATE STRING YYYYMMDD; <=31 inclusive UTC event days.
-- wai_stream_id STRING: verified WAI web stream. release_at_utc TIMESTAMP: actual rollout.
-- GA first-user source/medium throughout, not session attribution or exact visitors.
WITH extracted AS (
 SELECT event_name, TIMESTAMP_MICROS(event_timestamp) AS at,
   traffic_source.source AS source, traffic_source.medium AS medium,
   (SELECT value.string_value FROM UNNEST(event_params) WHERE key='page_location') AS location,
   (SELECT value.string_value FROM UNNEST(event_params) WHERE key='submission_id') AS request_id,
   (SELECT value.string_value FROM UNNEST(event_params) WHERE key='funnel_version') AS version
 FROM `workout-app-index-prod.analytics_555126329.events_*`
 WHERE _TABLE_SUFFIX BETWEEN @DS_START_DATE AND @DS_END_DATE
   AND REGEXP_CONTAINS(_TABLE_SUFFIX,r'^\d{8}$')
   AND DATE_DIFF(PARSE_DATE('%Y%m%d',@DS_END_DATE),PARSE_DATE('%Y%m%d',@DS_START_DATE),DAY) BETWEEN 0 AND 30
   AND platform='WEB' AND stream_id=@wai_stream_id
   AND event_name IN ('page_view','submission_page_one_completed','submission_free_completed','listing_purchase_confirmed')
), scoped AS (
 SELECT *, IF(at<@release_at_utc,'before free-path release','after free-path release') AS period
 FROM extracted
 WHERE DATE(at) BETWEEN PARSE_DATE('%Y%m%d',@DS_START_DATE) AND PARSE_DATE('%Y%m%d',@DS_END_DATE)
   AND at<=CURRENT_TIMESTAMP()
   AND (REGEXP_CONTAINS(location,r'^https://(www\.)?workoutappindex\.com/submit-app([?#].*)?$')
     OR location='/submit-app')
)
SELECT period,COALESCE(source,'(unknown)') AS first_user_source,COALESCE(medium,'(unknown)') AS first_user_medium,
 COUNTIF(event_name='page_view') AS submission_pageviews,
 COUNT(DISTINCT IF(event_name='submission_page_one_completed' AND version IN ('developer-1','developer-2') AND REGEXP_CONTAINS(request_id,r'^[A-Za-z0-9]{20}$'),request_id,NULL)) AS consented_saved_requests,
 COUNT(DISTINCT IF(event_name='submission_free_completed' AND version='developer-2' AND REGEXP_CONTAINS(request_id,r'^[A-Za-z0-9]{20}$'),request_id,NULL)) AS consented_free_completions,
 COUNT(DISTINCT IF(event_name='listing_purchase_confirmed' AND version IN ('developer-1','developer-2') AND REGEXP_CONTAINS(request_id,r'^[A-Za-z0-9]{20}$'),request_id,NULL)) AS consented_purchase_confirmations
FROM scoped GROUP BY period,first_user_source,first_user_medium
ORDER BY period,submission_pageviews DESC;
-- Same event-date window, not a mature saved-request cohort. Pageviews can repeat
-- (including offer navigation); late milestones can relate to an earlier save.
-- Never equate browser purchase confirmations with reconciled paid-order totals.
