-- 問5　修正　表示名でまとめない
SELECT COUNT(*) AS payments, COUNT(DISTINCT name) AS people
FROM payments
WHERE state = '確定';
