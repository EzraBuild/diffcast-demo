# API

- `POST /login` with `user` and `password`
- `GET /notes?page=1`
- `POST /notes` with `text`

## Errors

Every error is JSON with an `error` message.

| Status | When |
|---|---|
| 401 | Not signed in, or a wrong name or password |
| 404 | No such route |
