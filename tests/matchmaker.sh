# From the repository root, run npm run matchmaker in one terminal
# and sh tests/matchmaker.sh in another. See doc/matchmaker.openapi.yaml.
# This resets the local lobby and starts a new session for each curl request.

echo 1
curl -i -H "Accept: application/json" -H "Content-Type: application/json" -X GET localhost:4999/hello
echo
echo 2
curl -i -H "Accept: application/json" -H "Content-Type: application/json" -X PUT localhost:4999/test-reset
echo
echo 3
curl -i -H "Accept: application/json" -H "Content-Type: application/json" -X POST localhost:4999/new
echo
echo 4
curl -i -H "Accept: application/json" -H "Content-Type: application/json" -X GET localhost:4999/ls
echo
echo 5
curl -H "Accept: application/json" -H "Content-Type: application/json" -X GET localhost:4999/ls
echo
echo 6
curl -H "Accept: application/json" -H "Content-Type: application/json" -X PUT localhost:4999/test-reset
echo
echo 7
curl -H "Accept: application/json" -H "Content-Type: application/json" -X GET localhost:4999/ls
echo
echo 8
curl -H "Accept: application/json" -H "Content-Type: application/json" -X POST localhost:4999/new
echo
echo 9
curl -H "Accept: application/json" -H "Content-Type: application/json" -X POST localhost:4999/new
echo
echo 10
curl -H "Accept: application/json" -H "Content-Type: application/json" -X POST localhost:4999/new
echo
echo 11
curl -H "Accept: application/json" -H "Content-Type: application/json" -X DELETE localhost:4999/rm/100 
echo done

