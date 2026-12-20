-- 問5　修正　同姓同名を見落とさない
SELECT DISTINCT name
FROM entries
WHERE state = '受講'
ORDER BY name;
