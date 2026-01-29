def reverseLL(head):
    
    if head is None:
        return head
    
    prev = None
    nxt = None
    
    while head:
        nxt = head.next
        head.next = prev
        prev = head
        head = nxt
        
    return prev


class Node:
    def __init__(self, val):
        self.val = val
        self.next = None
        

arr = [1, 2, 3, 4, 5, 6]

head = Node(-1)
temp = head
for i in range(len(arr)):
    obj = Node(arr[i])
    temp.next = obj
    temp = temp.next
    
ans = reverseLL(head.next)

while ans:
    print(ans.val)
    ans = ans.next