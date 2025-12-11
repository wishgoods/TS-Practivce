import { Street } from './models/adress.interface'
import { type User, UserRole } from './models/user.interface'
import { type Working } from './models/working.interface'
import { type UserProfile } from './models/userProfile.interface'

type WorkingUser = User & Working
type UserWork = User | Working
type Node = { id: number; children?: Node[] };
type EssentialFields<T> = T extends WorkingUser
  ? { id: string; name: string; role: UserRole; job: string; address?: Street }
  : { id: string; name: string; role: UserRole };
type PartialWorkingUserProfile = {
  id: number;
  personal?: {
    name?: string;
    age?: number;
  };
  job?: string;
};

const users: User[] = [
  { id: 'u1', name: 'Kobi Shunak', email: 'kobi@example.com', role: UserRole.Admin, isActive: true, createdAt: new Date('2024-01-10'),address:Street.harimon },
  { id: 'u2', name: 'Dana Levi', email: 'dana@example.com', role: UserRole.Moderator, isActive: true, createdAt: new Date('2024-05-03'),address:Street.haela  },
  { id: 'u3', name: 'Avi Cohen', email: 'avi@example.com', role: UserRole.User, isActive: false, createdAt: new Date('2023-11-20')  },
    { id: 'u4', name: 'Moshe Cohen', email: 'moshe@example.com', role: UserRole.User, isActive: true, createdAt: new Date('2024-01-10'),address:Street.harimon },

]
const users2: User[] = [
  { id: 'u1', name: 'Kobi Shunak', email: 'kobi@example.com', role: UserRole.Admin, isActive: true, createdAt: new Date('2024-01-10'),address:Street.harimon },
  { id: 'u2', name: 'Dana Levi', email: 'dana@example.com', role: UserRole.Moderator, isActive: true, createdAt: new Date('2024-05-03'),address:Street.haela  },
  { id: 'u5', name: 'Avi Cohen', email: 'avi@example.com', role: UserRole.User, isActive: false, createdAt: new Date('2023-11-20')  },
    { id: 'u6', name: 'Moshe Cohen', email: 'moshe@example.com', role: UserRole.User, isActive: true, createdAt: new Date('2024-01-10'),address:Street.harimon },

]

// מחזיר שמות של משתמשים פעילים
function getActiveUserNames(users: User[]): string[] {
  return users.filter(user => user.isActive).map(user => user.name)
}

// מחזיר שמות של אדמינים פעילים
function getActiveAdminUserNames(users: User[]): string[] {
  return users.filter(user => user.isActive && user.role === UserRole.Admin).map(user => user.name)
}

// מחזיר מיילים של משתמשים לא פעילים
function getInteractiveUserEmails(users:User[]):string[] {
  return users.filter((user)=>!user.isActive).map(user=>user.email)
}

// מחזיר את המשתמשים לפי תפקיד מסוים
function getUsersByRole(users: User[], role: UserRole): User[] {
    return users.filter(user=>user.role===role)
}

// מחזיר סיכום טקסטואלי של כל המשתמשים עם מצב פעיל/לא פעיל
function getUserSummary(users: User[]): string[] {
  return users.map(user=>user.name+" ("+user.role+")"+" - "+(user.isActive?'active':'inactive'))
}

// מחזיר שמות של אדמינים עם מצב פעיל/לא פעיל
function getActiveAdmins(users: User[]): string[] {
  return users.reduce<string[]>((acc, user) => {
    if (user.role === UserRole.Admin) {
      acc.push(`${user.name} - ${user.isActive ? 'active' : 'inactive'}`);
    }
    return acc;
  }, []);
}

// מחזיר שמות של משתמשים עם כתובת קיימת
function getValidAddressUsers(users:User[]):String[] {
  return users.filter((user)=>user.address).map(user=>user.name)
}

// ממיין מערך לפי שדה מסוים, עולה או יורד
function sortByField<T>(arr: T[], field: keyof T, ascending = true): T[] {
  return arr.slice().sort((a, b) => {
    if (a[field] < b[field]) return ascending ? -1 : 1;
    if (a[field] > b[field]) return ascending ? 1 : -1;
    return 0;
  });
}

// מקבץ אובייקטים לפי ערך של שדה מסוים
function groupBy<T, K extends keyof T>(arr: T[], key: K): Record<string, T[]> {
  return arr.reduce((acc, obj) => {
    const groupKey = String(obj[key]);
    if (!acc[groupKey]) acc[groupKey] = [];
    acc[groupKey].push(obj);
    return acc;
  }, {} as Record<string, T[]>);
}

// ממזג שני מערכים לפי id ומחזיר מערך עם פריטים ייחודיים
function mergeById<T extends { id: String }>(arr1: T[], arr2: T[]): T[] {
  const map = new Map(arr1.map(item => [item.id, item]));
  arr2.forEach(item => map.set(item.id, item));
  return Array.from(map.values());
}

// מחזיר מחרוזת עם הסבר אם הערך מספר או מחרוזת
function formatValue(value: string | number): string {
  return typeof value === 'number' ? `Number: ${value}` : `String: ${value}`;
}

// מחזיר מחרוזת שמתארת אדמין עם שם, תפקיד, עבודה וכתובת
function describeAdmin(user: WorkingUser): string {
  return `${user.name} ( role: ${user.role}) is working in ${user.job} with address: ${user.address}`;
}

// מחזיר את הערך של שדה מסוים עבור פריט מסוים במערך (Promise)
function fetchField<T extends { id: string }, K extends keyof T>(
   arr: T[], field: K, index: number 
): Promise<{ id: string; value: T[K] | null }> 
{
  return new Promise((resolve) => {
    const delay = Math.floor(Math.random() * 200) + 100; 
    setTimeout(() => {
      const item = arr[index]; 
      if (!item) { 
        resolve({ id: "", value: null }); 
      } else { 
        resolve({ id: item.id, value: item[field] }); 
      }
    }, delay); 
  });
}

// מחזיר מערך של Promise עם כל הערכים של שדה מסוים מכל הפריטים במערך
function fetchAllFields<T extends { id: string }, K extends keyof T>(
  arr: T[],
  field: K
): Promise<{ id: string; value: T[K] | null }[]> {
  return Promise.all(
    arr.map((item) => {
      const delay = Math.floor(Math.random() * 200) + 100;
      return new Promise<{ id: string; value: T[K] | null }>((resolve) => {
        setTimeout(() => {
          if (!item) {
            resolve({ id: "", value: null });
          } else {
            resolve({ id: item.id, value: item[field] });
          }
        }, delay);
      });
    })
  );
}

// מחזיר שמות משתמשים מתוך פרופיל, או "Unknown" אם אין שם
function getProfileNames(users:UserProfile[]):String[] {
  return users.reduce<string[]>((arr,user)=>{
    if(user.personal?.name)
      arr.push(user.personal.name)
    else
      arr.push("UnKnown")
    return arr
  },[])
}

// מסנן מערך לפי פונקציית תנאי
function filterBy<T>(
  arr: T[],
  predicate: (item: T) => boolean
): T[] {
  return arr.filter(predicate);
}

// מקבץ משתמשים לפי תפקיד
function groupUsersByRole(
  users: User[]
): Record<UserRole, User[]> {
  return users.reduce((acc, user) => {
    const role = user.role;
    if (!acc[role]) acc[role] = [];
    acc[role].push(user);
    return acc;
  }, {} as Record<UserRole, User[]>);
}

// מחזיר רשימה שטוחה של כל ה-ids בעץ Node
function getAllIds(node:Node):number[]{
  let ids=[]
  ids.push(node.id)
  if(node.children)
    for (const child of node.children) {
      ids = ids.concat(getAllIds(child))
    }
  return ids;
}

// מחזיר מערך של אובייקטים עם שם ותפקיד בלבד
function summarizeUsers(users:User[]):{ name: string, role: string }[] {
  return users.reduce<{ name: string,role: string }[]>((arr,user)=>{
      arr.push({name:user.name,role:user.role})
      return arr
  },[])
}

// מחזיר מיילים של משתמשים לא פעילים לפי תפקיד
function getInactiveUserEmailsByRole(users:User[],role:UserRole):String[] {
  return users.filter((user)=>!user.isActive&&user.role===role).map(user=>user.email)
}

// מעדכן שדה מסוים של משתמש לפי id ומחזיר מערך חדש
function updateUserField<T extends User, K extends keyof User>(users: T[], userId: string, key: K, value: T[K]): T[] {
   return users.map(user =>
    user.id === userId
      ? { ...user, [key]: value }
      : user
  );
}

// ממיר שם משתמש לפורמט "שם משפחה, שם פרטי", תומך במספר חלקי שם משפחה
function formatUserName(
  user: User, 
  lastNameParts: number = 1
): string {
  const parts = user.name.trim().split(" ");
  if (parts.length === 0) return "";
  if (parts.length <= lastNameParts) return parts.join(" ");
  const lastName = parts.slice(-lastNameParts).join(" ");
  const firstName = parts.slice(0, parts.length - lastNameParts).join(" ");
  return `${lastName}, ${firstName}`;
}

// מחלץ מערך של ערכים משדה מסוים מכל האובייקטים
function pluckField<T, K extends keyof T>(arr: T[], key: K): T[K][] {
  return arr.map(user=> user[key])
}

// מעדכן שדה של משתמש לפי id ומחזיר מערך חדש (עותק)
function updateUserFieldByid<T extends User, K extends keyof User>(users: T[], userId: string, key: K, value: T[K]): T[] {
    return users.map(user =>
    user.id === userId
      ? { ...user, [key]: value }
      : user
  );
}

// ממזג שני מערכים ומחזיר ערכים ייחודיים לפי שדה מסוים
function mergeUniqueByField<T, K extends keyof T>(
  arr1: T[],
  arr2: T[],
  key: K
): T[] {
  const result_map = new Map<T[K], T>();
  arr1.forEach(item => { result_map.set(item[key], item); });
  arr2.forEach(item => { result_map.set(item[key], item); });
  return Array.from(result_map.values());
}

// מחזיר את הערך הראשון הקיים של שדה מסוים במערך, או null אם לא נמצא
function fetchFirstAvailableField<T extends { id: string }, K extends keyof T>(
  arr: T[],
  field: K
): Promise<T[K] | null> {
  return new Promise((resolve) => {
    for (const element of arr) {
      if (field in element) {
        setTimeout(() => { resolve(element[field]); }, 200);
        return;
      }
    }
    resolve(null);
  });
}

// מחזיר מערך שטוח של כל הצמתים בעץ
function flattenNodes(nodes: Node[]): Node[] {
  let arr: Node[] = [];
  for (const node of nodes) {
    arr.push(node);
    if (node.children) {
      arr = arr.concat(flattenNodes(node.children));
    }
  }
  return arr;
}

// גרסה עם reduce שמחזירה מערך שטוח של צמתים
function flattenNodesReduce(nodes: Node[]): Node[] {
  return nodes.reduce<Node[]>((acc, node) => {
    acc.push(node);
    if (node.children) acc.push(...flattenNodes(node.children));
    return acc;
  }, []);
}

// Type Guard: בודק אם המשתמש הוא WorkingUser (יש לו שדה job)
function isWorkingUser(user: User | WorkingUser): user is WorkingUser {
  return (user as WorkingUser).job !== undefined;
}


// console.log(getActiveUserNames(users))       // ['Kobi Shunak', 'Dana Levi']
// console.log(getActiveAdminUserNames(users))  // ['Kobi Shunak']
// console.log(UserRole.Admin)                  // 'admin'
// console.log(getInteractiveUserEmails(users));
// console.log(getUsersByRole(users,UserRole.User));
// console.log(getUserSummary(users));
// console.log(getActiveAdmins(users))
//console.log(getValidAddressUsers(users));
//console.log(sortByField(users,'createdAt',false));
//console.log(groupBy(users,'createdAt'));
//console.log(mergeById(users,users2));
//console.log(describeAdmin({ id: 'u1', name: 'Kobi Shunak', email: 'kobi@example.com', role: UserRole.Admin, isActive: true, createdAt: new Date('2024-01-10'),address:Street.harimon,job:"Developer" },));


// (async () => {
//   const fieldValue = await fetchField(users, "name",0);
//   console.log(fieldValue); // { id: 1, value: "Kobi" }
// })();
// (async () => {
//   const fieldValue = await fetchAllFields(users, "name");
//   console.log(fieldValue); 
// })();