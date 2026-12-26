# Umoja Community: Design Document

Umoja is a platform where people create and join communities, share posts and organize events.

## 1. User Stories

1. As a visitor, I can register and log in so that I have an account.
2. As a member, I can browse and search communities by name so that I can find ones I care about.
3. As a member, I can view a community's details so that I can decide whether to join.
4. As a member, I can create a community so that I can bring people together around a topic.
5. As a member, I can join or leave a public community so that I control what I follow.
6. As a community owner, I can approve or remove members so that the group stays healthy.
7. As a member, I can post inside a community I belong to so that I can share updates.
8. As a community owner, I can create events so that members can meet up.
9. As an admin, I can remove any community or user so that I can handle abuse.

## 2. Roles

**Platform level** (stored on `User.role`)

| Role      | Can do |
| `ADMIN` | Manage all users and communities, remove abusive content |
| `MEMBER` | Register, create communities, join communities, post |

**Community level** (stored on `Membership.role`)

| Role    | Can do |
| `OWNER` | Edit the community, manage members, create events, delete posts |
| `MEMBER` | Read the community, post, attend events, leave |

## 3. Entities

**User**

| Field | Type | Notes |
| id    | string | primary key |
| name  | string | |
| email | string | unique |
| passwordHash | string | never returned by the API |
| role | `ADMIN` or `MEMBER` | default `MEMBER` |
| createdAt | Date | |

**Community**

| Field | Type | Notes |
| id    | string | primary key |
| name  | string | required, max 100 chars |
| description | string | required |
| type | `public` or `private` | |
| createdAt | Date | |

**Membership** (joins User and Community)

| Field | Type | Notes |
| id    | string | primary key |
| userId | string | refers to User |
| communityId | string | refers to Community |
| role | `OWNER` or `MEMBER` | |
| joinedAt | Date | |

**Post**

| Field | Type | Notes |
| id    | string | primary key |
| communityId | string | refers to Community |
| authorId | string | refers to User |
| content | string | |
| createdAt | Date | |

**Event**

| Field | Type | Notes |
| id    | string | primary key |
| communityId | string | refers to Community |
| title | string | |
| description | string | |
| location | string | |
| startsAt | Date | |
| createdBy | string | refers to User |

## 4. API

All routes are prefixed with `/api`.

| Method | Path | Description | Success | Errors | Status |
| GET | `/communities` | List communities, optional `?search=` filters by name | 200 | | Week 1 |
| GET | `/communities/:id` | Get one community | 200 | 404 | Week 1 |
| POST | `/communities` | Create a community | 201 | 400 | Week 1 |
| PATCH | `/communities/:id` | Update a community (owner) | 200 | 400, 403, 404 | Planned |
| DELETE | `/communities/:id` | Delete a community (owner or admin) | 204 | 403, 404 | Planned |
| POST | `/auth/register` | Create an account | 201 | 400, 409 | Planned |
| POST | `/auth/login` | Log in, receive a token | 200 | 401 | Planned |
| POST | `/communities/:id/members` | Join a community | 201 | 404, 409 | Planned |
| DELETE | `/communities/:id/members/me` | Leave a community | 204 | 404 | Planned |
| GET | `/communities/:id/posts` | List posts | 200 | 404 | Planned |
| POST | `/communities/:id/posts` | Create a post (members) | 201 | 400, 403 | Planned |
| GET | `/communities/:id/events` | List events | 200 | 404 | Planned |
| POST | `/communities/:id/events` | Create an event (owner) | 201 | 400, 403 | Planned |