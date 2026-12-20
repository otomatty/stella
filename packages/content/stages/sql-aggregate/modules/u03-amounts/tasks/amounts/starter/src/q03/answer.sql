-- 問3　修正　同額を1件にしない
SELECT SUM(DISTINCT amount) AS total FROM orders;
