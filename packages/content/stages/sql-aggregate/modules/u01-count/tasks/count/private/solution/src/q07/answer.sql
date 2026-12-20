SELECT COUNT(*) AS calls, COUNT(finished_on) AS finished
FROM support
WHERE medium = '電話';
