WITH replacements (class_name, email) AS (
  VALUES
    ('Primary 4R', 'kelechukwuchidimma32@gmail.com'),
    ('Nursery 1S', 'chinaemeremmirabel@gmail.com'),
    ('Nursery 1T', 'derac4154@gmail.com'),
    ('Primary 1S', 'divinevictory253@gmail.com'),
    ('Nursery 2R', 'teachernenye@gmail.com'),
    ('Nursery 2T', 'sandramadu85@gmail.com'),
    ('Primary 4T', 'fabian.i.nwangwu@gmail.com'),
    ('Nursery 3T', 'okoyechinaemerem4@gmail.com'),
    ('Nursery 2S', 'onyii4god91@gmail.com'),
    ('Nursery 3R', 'onuigbochidimmamaureen042@gmail.com'),
    ('Primary 3R', 'mijane4real@gmail.com')
),
removed AS (
  DELETE FROM public.staff_class_assignments AS existing
  WHERE EXISTS (
    SELECT 1
    FROM replacements AS replacement
    WHERE existing.class_name = replacement.class_name
      AND existing.email <> replacement.email
  )
  OR (
    lower(existing.email) = 'teachernenye@gmail.com'
    AND existing.class_name <> 'Nursery 2R'
  )
),
assigned AS (
  INSERT INTO public.staff_class_assignments (email, class_name, active)
  SELECT email, class_name, TRUE
  FROM replacements
  WHERE TRUE
  ON CONFLICT (email, class_name) DO UPDATE SET active = TRUE
  RETURNING class_name, email, active
)
SELECT class_name, email, active
FROM assigned
ORDER BY class_name;            