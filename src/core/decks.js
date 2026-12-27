// Three small decks for a first week. Written for Skerry; each fact is a standard one.
const deck = (name, about, links, topics) => ({ name, about, links, cards: Object.entries(topics).flatMap(([topic, list]) => list.map(([front, back]) => ({ topic, front, back }))) });

export const DECKS = [
  deck('Data structures and algorithms', 'What common structures cost, and why.', [['Growth of functions', 'Sorting'], ['Growth of functions', 'Hash tables'], ['Trees and heaps', 'Sorting']], {
    'Growth of functions': [
      ['What does it mean that `f(n)` is `O(g(n))`?', 'There are constants `c > 0` and `n0` such that `f(n) <= c * g(n)` for all `n >= n0`. It is an upper bound on growth, not a running time.'],
      ['How does Big-Theta differ from Big-O?', 'Big-Theta bounds growth from above and below, so it is a tight bound. Big-O is only an upper bound.'],
      ['Put in order of growth, slowest first: `n log n`, `2^n`, `log n`, `n^2`, `n`', '`log n`, `n`, `n log n`, `n^2`, `2^n`'],
      ['How many steps does binary search take on a sorted array of `n` items, and why?', '`O(log n)`. Each comparison halves what is left to search.'],
      ['What does amortized `O(1)` mean for appending to a dynamic array?', 'A single append may cost `O(n)` when the array is copied to a larger one, but any `n` appends cost `O(n)` together. That needs the array to grow by a constant factor each time.'],
      ['How long does this take?\n```\nfor i in 1..n:\n  j = 1\n  while j < n:\n    j = j * 2\n```', '`O(n log n)`. The inner loop doubles `j`, so it runs about `log n` times, once for each of `n` outer steps.'],
    ],
    Sorting: [
      ['What is the worst case of quicksort, and when does it happen?', '`O(n^2)`, when each pivot leaves nearly everything on one side. Picking the first item as pivot does this on an array that is already sorted.'],
      ['What are the time and extra space of merge sort on an array?', '`O(n log n)` in every case, with `O(n)` extra space in the usual version.'],
      ['What makes a sort stable?', 'Items with equal keys keep the order they had before.'],
      ['Why can no comparison sort beat `n log n` in the worst case?', 'It must tell `n!` orders apart. A decision tree with `n!` leaves has height at least `log2(n!)`, which grows as `n log n`.'],
      ['When is insertion sort a good choice?', 'For very short arrays, or ones that are nearly sorted. It takes `O(n + d)` time, where `d` is the number of pairs out of order.'],
      ['How can counting sort run in linear time?', 'It does not compare items. It counts keys from a small range of size `k`, for `O(n + k)` time.'],
    ],
    'Hash tables': [
      ['What do lookups in a hash table cost, on average and at worst?', '`O(1)` on average with a good hash function and a bounded load factor. `O(n)` at worst, if all keys collide in one chain.'],
      ['What is the load factor of a hash table?', 'The number of stored entries divided by the number of buckets.'],
      ['Name two ways to deal with collisions.', '**Chaining**: each bucket holds a list of entries. **Open addressing**: look for another free slot in the table, for example by linear probing.'],
      ['If two keys are equal, what must be true of their hashes?', 'They must be equal too. The reverse does not hold: different keys may share a hash.'],
      ['Why not simply empty a slot when deleting with linear probing?', 'A search stops at an empty slot, so later entries in the same run would no longer be found. Mark the slot as deleted, or shift the later entries back.'],
    ],
    'Trees and heaps': [
      ['In which order does an inorder walk visit a binary search tree?', 'In sorted order: left subtree, node, right subtree.'],
      ['What is the worst height of a plain binary search tree with `n` keys?', '`n - 1` edges, a straight line, for example when keys are inserted in sorted order.'],
      ['What must hold at every node of a min-heap?', 'Its key is no larger than the keys of its children, so the smallest key is at the root.'],
      ['Where are the children of index `i` in a heap stored in an array that starts at 0?', 'At `2i + 1` and `2i + 2`. The parent is at `(i - 1) / 2`, rounded down.'],
      ['How long does it take to build a heap from `n` items at once?', '`O(n)`, by sifting down from the last parent to the root. Most nodes are near the bottom and move only a little.'],
      ['What does an AVL tree keep true?', 'At every node, the heights of the two subtrees differ by at most 1. That keeps the height at `O(log n)`.'],
    ],
  }),
  deck('Operating systems', 'Processes, memory and the trouble with sharing.', [['Processes and threads', 'Locks and races'], ['Processes and threads', 'Virtual memory']], {
    'Processes and threads': [
      ['What do threads of one process share, and what does each have of its own?', 'They share the address space, including the heap, globals and code, and open files. Each has its own stack, registers and program counter.'],
      ['What does `fork()` return?', '0 in the child, the process ID of the child in the parent, and -1 in the caller if it failed.'],
      ['What happens during a context switch?', 'The kernel saves the state of the running thread, such as its registers and program counter, and loads the saved state of another. Switching process also switches the address space.'],
      ['What is a zombie process?', 'One that has ended but whose exit status has not yet been read by its parent with `wait()`. It holds an entry in the process table and little else.'],
      ['What is preemptive scheduling?', 'The kernel can stop a running thread, usually at a timer interrupt, and give the processor to another. The thread does not have to agree.'],
    ],
    'Virtual memory': [
      ['What does a page table map?', 'Virtual page numbers to physical frame numbers, with bits for permissions and whether the page is present.'],
      ['What is the TLB?', 'A small, fast cache in the processor of recent translations from virtual to physical pages. A hit avoids walking the page table.'],
      ['What happens on a page fault for a page that is on disk?', 'The processor traps to the kernel, which finds a free frame, reads the page from disk, updates the page table and runs the instruction again.'],
      ['With 4 KiB pages, how many bits of an address are the offset?', '12, because 4 KiB is `2^12` bytes.'],
      ['What is thrashing?', 'The running programs need more pages than fit in memory, so the system spends most of its time moving pages in and out.'],
    ],
    'Locks and races': [
      ['What is a race condition?', 'The result depends on the timing of threads or processes that share something, and some timings give a wrong result.'],
      ['Which four conditions must all hold for deadlock?', 'Mutual exclusion, hold and wait, no preemption, and circular wait. Breaking any one of them prevents it.'],
      ['Why is `count++` from two threads unsafe?', 'It is a read, an add and a write. Both threads can read the same value, and then one of the additions is lost.'],
      ['Why wait on a condition variable in a `while` loop and not an `if`?', 'After waking, the condition may be false again: another thread got there first, or the wakeup was spurious. The loop checks again.'],
      ['How does a semaphore differ from a mutex?', 'A semaphore is a counter that any thread may raise or lower. A mutex is held by one thread, which is the one that must release it.'],
    ],
  }),
  deck('Networks and the web', 'From packets to pages.', [['TCP and UDP', 'HTTP'], ['Names and addresses', 'HTTP']], {
    'TCP and UDP': [
      ['What does TCP offer that UDP does not?', 'A connection with reliable, ordered delivery of a stream of bytes, plus flow control and congestion control.'],
      ['Name the three messages of the TCP handshake.', '`SYN` from the client, `SYN-ACK` from the server, `ACK` from the client.'],
      ['Flow control or congestion control: which protects what?', 'Flow control protects the receiver from being sent more than it can hold. Congestion control protects the network between.'],
      ['Why might a video call use UDP?', 'A late packet is useless in a live call. UDP does not hold back newer data while an old packet is sent again.'],
      ['Which four values identify a TCP connection?', 'Source address, source port, destination address and destination port.'],
    ],
    HTTP: [
      ['What does it mean that HTTP is stateless?', 'Each request stands on its own. The protocol does not require the server to remember earlier ones, so state is carried by things such as cookies.'],
      ['What do the status code groups 2xx, 3xx, 4xx and 5xx mean?', '2xx success, 3xx redirection, 4xx an error in the request, 5xx an error in the server.'],
      ['What does it mean that `PUT` is idempotent?', 'Sending the same request several times is meant to have the same effect on the server as sending it once.'],
      ['How do 401 and 403 differ?', '401: you have not shown valid credentials. 403: the server understood the request but refuses it, and logging in again will not help.'],
      ['What does TLS give a connection?', 'Privacy, integrity, and proof of who the server is, by means of its certificate.'],
    ],
    'Names and addresses': [
      ['What does DNS do?', 'It looks up records for names, most often the IP address that belongs to a domain name.'],
      ['How do A and AAAA records differ?', 'An A record holds an IPv4 address. An AAAA record holds an IPv6 address.'],
      ['How many addresses does the block `192.168.1.0/24` contain?', '256. The first 24 of 32 bits are fixed, which leaves 8 bits. In ordinary use, 254 of them can be given to hosts.'],
      ['What does ARP find out?', 'The hardware (MAC) address that belongs to an IPv4 address on the local network.'],
      ['What does the TTL of a DNS record say?', 'How many seconds a resolver may keep the answer before it has to ask again.'],
    ],
  }),
];
