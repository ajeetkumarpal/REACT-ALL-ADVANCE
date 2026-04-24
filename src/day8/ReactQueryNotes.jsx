/*
React Query - Short Notes (No Bakwas) 💯
1. useMutation
POST/PUT/DELETE ke liye
onMutate → call se pehle
onSuccess → kam ho gaya
onError → fail ho gaya
onSettled → dono me chalega



2. Query Keys
Cache ka address
["todos"] = saari list
["todo", id] = ek item
Key change → refetch



3. setQueryData
Cache me khud se dalna
Instant update
Network call nahi



4. invalidateQueries
Cache ko purana mark karna
Background me refetch
Network call haan





5. Options (Yaad Karle)
Option	Default	Matlab
staleTime	0	kitni der fresh
gcTime	5 min	cache kitni der rakhega
refetchOnWindowFocus	true	tab switch pe refetch?
refetchOnMount	true	mount pe refetch?
enabled	true	apne aap chale?
retry	3	fail pe kitni baar try




6. Pagination
Page state alag
Query key me page bhej
Har page ki alag cache





7. useInfiniteQuery
Load more ke liye
fetchNextPage → agla page lao
hasNextPage → agla hai ki nahi
getNextPageParam → batata hai agla kaunsa



8. Optimistic Update
Pehle UI dikhao (onMutate)
Phir API call
Fail ho to wapas purana (rollback)


*/