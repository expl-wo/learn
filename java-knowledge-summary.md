# Java知识点及重难点总结

## 📚 一、Java基础语法

### 1.1 数据类型与变量

| 类型分类 | 关键字 | 占用空间 | 范围 |
|---------|--------|---------|------|
| **字节型** | byte | 1字节 | -128 ~ 127 |
| **短整型** | short | 2字节 | -32768 ~ 32767 |
| **整型** | int | 4字节 | -2³¹ ~ 2³¹-1 |
| **长整型** | long | 8字节 | -2⁶³ ~ 2⁶³-1 |
| **单精度浮点** | float | 4字节 | ±3.4E38 |
| **双精度浮点** | double | 8字节 | ±1.7E308 |
| **字符型** | char | 2字节 | Unicode字符 |
| **布尔型** | boolean | - | true/false |

```java
// 基本数据类型示例
int age = 25;
double price = 99.99;
char grade = 'A';
boolean isActive = true;
long bigNumber = 1234567890L;
float pi = 3.14F;

// 自动类型转换（小→大）
int num = 100;
double d = num; // 自动转换为double

// 强制类型转换（大→小）
double dNum = 99.99;
int iNum = (int) dNum; // 结果为99，丢失精度
```

### 1.2 运算符

| 运算符类型 | 符号 | 示例 |
|-----------|------|------|
| 算术运算符 | `+` `-` `*` `/` `%` | `a + b` |
| 关系运算符 | `==` `!=` `>` `<` `>=` `<=` | `a > b` |
| 逻辑运算符 | `&&` `\|\|` `!` | `a && b` |
| 位运算符 | `&` `\|` `^` `~` `<<` `>>` `>>>` | `a & b` |
| 三元运算符 | `(条件) ? 值1 : 值2` | `max = a > b ? a : b` |
| 赋值运算符 | `=` `+=` `-=` `*=` `/=` `%=` | `a += b` |

### 1.3 流程控制

```java
// if-else 条件判断
if (score >= 90) {
    System.out.println("优秀");
} else if (score >= 60) {
    System.out.println("及格");
} else {
    System.out.println("不及格");
}

// switch 表达式（支持箭头语法和yield）
String dayName = switch (day) {
    case MONDAY -> "周一";
    case TUESDAY -> "周二";
    default -> "未知";
};

// for循环
for (int i = 0; i < 10; i++) {
    System.out.println(i);
}

// 增强for循环（for-each）
List<String> names = List.of("Alice", "Bob", "Charlie");
for (String name : names) {
    System.out.println(name);
}

// while 和 do-while 循环
while (condition) { /* ... */ }
do { /* ... */ } while (condition);
```

---

## 🎯 二、面向对象编程（OOP）【重难点】

### 2.1 类与对象

```java
public class Person {
    // 成员变量（属性）
    private String name;
    private int age;
    
    // 构造方法
    public Person() {}
    
    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }
    
    // Getter / Setter
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    // 方法
    public void introduce() {
        System.out.println("我是" + name + "，今年" + age + "岁");
    }
}
```

### 2.2 封装、继承、多态 【⭐ 核心难点】

#### 封装（Encapsulation）
```java
// 隐藏内部实现细节，提供公共访问方式
public class BankAccount {
    private double balance; // 私有属性，外部无法直接访问
    
    public double getBalance() { return balance; }
    
    public void deposit(double amount) {
        if (amount > 0) { // 数据验证
            balance += amount;
        }
    }
}
```

#### 继承（Inheritance）
```java
class Animal {
    protected String name;
    
    public void eat() {
        System.out.println(name + "正在吃东西");
    }
}

// extends 实现继承
class Dog extends Animal {
    @Override
    public void eat() {
        System.out.println(name + "正在吃狗粮"); // 方法重写
    }
    
    public void bark() {
        System.out.println(name + "在叫：汪汪！");
    }
}
```

#### 多态（Polymorphism）
```java
class Cat extends Animal {
    @Override
    public void eat() {
        System.out.println(name + "正在吃猫粮");
    }
}

// 编译时看左边，运行时看右边
Animal myDog = new Dog(); // 向上转型
Animal myCat = new Cat();

myDog.eat(); // 输出：xxx正在吃狗粮（实际执行子类方法）
myCat.eat(); // 输出：xxx正在吃猫粮

// 向下转型（需要instanceof判断）
if (myDog instanceof Dog) {
    Dog dog = (Dog) myDog; // 安全向下转型
    dog.bark();
}
```

> **💡 多态三要素**
> 1. 继承关系
> 2. 方法重写
> 3. 父类引用指向子类对象（向上转型）

### 2.3 抽象类与接口 【⭐ 重点】

#### 抽象类（Abstract Class）
```java
// 使用 abstract 关键字修饰
abstract class Shape {
    protected String color;
    
    // 可以有构造方法和普通成员
    public Shape(String color) {
        this.color = color;
    }
    
    // 普通方法（有具体实现）
    public String getColor() { return color; }
    
    // 抽象方法（无实现，必须被子类重写）
    public abstract double getArea();
}

class Circle extends Shape {
    private double radius;
    
    public Circle(double radius, String color) {
        super(color);
        this.radius = radius;
    }
    
    @Override
    public double getArea() {
        return Math.PI * radius * radius;
    }
}
```

#### 接口（Interface）
```java
// 接口定义规范（JDK8+）
interface Drawable {
    // 常量默认为 public static final
    int MAX_SIZE = 1000;
    
    // 抽象方法默认为 public abstract
    void draw();
    
    // JDK8+ 默认方法
    default void resize() {
        System.out.println("调整大小...");
    }
    
    // JDK8+ 静态方法
    static void info() {
        System.out.println("这是Drawable接口");
    }
}

// 一个类可以实现多个接口
class Rectangle implements Drawable, Comparable<Rectangle> {
    @Override
    public void draw() {
        System.out.println("绘制矩形");
    }
    
    @Override
    public int compareTo(Rectangle other) {
        return 0;
    }
}
```

#### 抽象类 vs 接口对比

| 特性 | 抽象类 | 接口 |
|------|--------|------|
| 继承关系 | 单继承 | 多实现 |
| 构造方法 | ✅ 有 | ❌ 无 |
| 成员变量 | 可有各种类型 | 默认 public static final |
| 普通方法 | ✅ 有具体实现 | JDK8+可加default |
| 设计目的 | 代码复用 | 定义契约/规范 |
| 典型场景 | is-a 关系 | can-do / has-a 关系 |

---

## 📦 三、集合框架 【⭐ 重难点】

### 3.1 集合体系架构图

```
Collection (接口)
├── List (有序, 可重复)
│   ├── ArrayList      → 数组实现，查询快O(1)，增删慢O(n)
│   ├── LinkedList     → 双向链表，增删快O(1)，查询慢O(n)
│   └── Vector         → 线程安全版本（已过时）
├── Set (无序, 不重复)
│   ├── HashSet        → 基于HashMap，无序，O(1)
│   ├── LinkedHashSet  → 有序HashSet（插入顺序）
│   └── TreeSet        → 基于红黑树，有序，O(log n)
└── Queue (队列)
    ├── LinkedList
    └── PriorityQueue

Map (接口)
├── HashMap            → 无序，线程不安全，允许null
├── LinkedHashMap      → 有序HashMap（插入顺序或访问顺序）
├── TreeMap            → 基于红黑树，按键排序
└── Hashtable          → 线程安全版本（已过时）
```

### 3.2 List接口使用

```java
// ArrayList - 最常用的列表
List<String> list = new ArrayList<>();
list.add("Apple");
list.add("Banana");
list.add("Cherry");

// 遍历方式
for (int i = 0; i < list.size(); i++) {
    System.out.println(list.get(i));
}

for (String item : list) {
    System.out.println(item);
}

// Iterator遍历（安全删除元素）
Iterator<String> it = list.iterator();
while (it.hasNext()) {
    String item = it.next();
    if ("Banana".equals(item)) {
        it.remove(); // 安全删除
    }
}

// JDK8+ Stream API
list.stream()
    .filter(s -> s.startsWith("A"))
    .map(String::toUpperCase)
    .forEach(System.out::println);

// Arrays工具类转List（固定大小，不能add/remove！）
String[] array = {"A", "B", "C"};
List<String> fixedList = Arrays.asList(array); // 固定长度！

// 正确的数组转List方式
List<String> mutableList = new ArrayList<>(Arrays.asList(array));
List<String> mutableList2 = List.of(array); // JDK9+
```

### 3.3 Set接口使用 【⭐ HashSet原理是重点】

```java
// HashSet - 去重的关键：hashCode() + equals()
Set<Person> set = new HashSet<>();
set.add(new Person("Alice"));
set.add(new Person("Alice")); // 如果没有正确重写hashCode/equals，会添加成功！

// 自定义类必须重写 hashCode() 和 equals()
@Override
public boolean equals(Object o) {
    if (this == o) return true;
    if (o == null || getClass() != o.getClass()) return false;
    Person person = (Person) o;
    return Objects.equals(name, person.name) && 
           Objects.equals(age, person.age);
}

@Override
public int hashCode() {
    return Objects.hash(name, age);
}
```

### 3.4 Map接口使用 【⭐ 核心必考】

```java
Map<String, Integer> map = new HashMap<>();

// 添加元素
map.put("apple", 10);
map.put("banana", 20);
map.put("cherry", 15);

// 获取元素
Integer count = map.get("apple");
Integer orDefault = map.getOrDefault("grape", 0); // 不存在返回默认值

// 遍历方式一：entrySet（推荐，效率最高）
for (Map.Entry<String, Integer> entry : map.entrySet()) {
    System.out.println(entry.getKey() + ": " + entry.getValue());
}

// 遍历方式二：keySet
for (String key : map.keySet()) {
    System.out.println(key + ": " + map.get(key));
}

// 遍历方式三：forEach（Lambda）
map.forEach((k, v) -> System.out.println(k + "=" + v));

// 判断操作
boolean contains = map.containsKey("apple");
boolean empty = map.isEmpty();
int size = map.size();

// 删除元素
map.remove("banana");
map.clear(); // 清空所有
```

### 3.5 HashMap底层原理 【⭐⭐⭐ 必考重点】

```
HashMap结构：
┌─────────────────────────────────────┐
│  Node<K,V>[] table（数组）           │
│  [0] → null                        │
│  [1] → Entry1 → Entry2（链表）       │  ← 链表长度 > 8 且数组长度 >= 64 时转为红黑树
│  [2] → null                        │
│  [3] → TreeNode1 → TreeNode2...（红黑树）│
│  [...]                              │
│  [15] → null                       │
└─────────────────────────────────────┘

重要参数：
- initialCapacity: 初始容量（默认16）
- loadFactor: 负载因子（默认0.75）
- threshold: 扩容阈值 = capacity * loadFactor（默认12）

put流程：
1. 计算key的hash值: hash = (h = key.hashCode()) ^ (h >>> 16)
2. 计算索引位置: index = hash & (n-1) （位运算优化取模）
3. 位置为空 → 直接插入
4. 位置非空 → 发生hash碰撞
   - key相同 → 覆盖value
   - key不同 → 链表追加（尾插法，JDK8后）/ 或加入红黑树
5. 元素数量超过threshold → 触发resize()扩容（2倍扩容）

为什么容量必须是2的n次方？
→ 保证 index = hash & (n-1) 等价于 hash % n，且分布均匀
```

### 3.6 ConcurrentHashMap线程安全原理

```java
// JDK7: 分段锁（Segment）
// 将数组分成多个Segment，每个Segment一把锁

// JDK8: CAS + synchronized（锁粒度更细）
ConcurrentMap<String, Integer> cmap = new ConcurrentHashMap<>();

cmap.put("key", 1);  // 只锁当前桶的第一个节点
cmap.computeIfAbsent("newKey", k -> 0);  // 原子操作

// 常用并发安全方法
cmap.putIfAbsent("key", 2);  // 不存在才放入
cmap.replace("key", 2, 3);   // 值匹配才替换
```

---

## 🔒 四、异常处理

### 4.1 异常体系

```
Throwable (根类)
├── Error (严重错误，程序无法恢复)
│   ├── OutOfMemoryError      内存溢出
│   ├── StackOverflowError     栈溢出
│   └── VirtualMachineError    JVM错误
└── Exception (异常，可以捕获处理)
    ├── RuntimeException (非检查异常/运行时异常)
    │   ├── NullPointerException      空指针异常 ⭐最常见
    │   ├── ArrayIndexOutOfBoundsException 数组越界
    │   ├── ClassCastException        类型转换异常
    │   ├── IllegalArgumentException  参数非法
    │   └── NumberFormatException     数字格式错误
    └── CheckedException (检查异常，必须处理)
        ├── IOException              IO异常
        ├── SQLException             SQL异常
        └── FileNotFoundException    文件未找到
```

### 4.2 异常处理机制

```java
try {
    // 可能抛出异常的代码
    FileReader reader = new FileReader("file.txt");
    // ...
} catch (FileNotFoundException e) {
    // 处理特定异常
    e.printStackTrace();
    System.err.println("文件不存在：" + e.getMessage());
} catch (IOException e) {
    // 处理其他IO异常
    logger.error("读取文件失败", e);
} finally {
    // 无论是否发生异常都会执行（通常用于资源释放）
    System.out.println("清理资源");
}

// try-with-resources（自动关闭资源，推荐）
try (FileReader fr = new FileReader("file.txt")) {
    // 使用资源...
} catch (IOException e) {
    // 异常处理
} // 无需finally，资源自动关闭

// throw vs throws
public void validate(int age) throws IllegalArgumentException {
    if (age < 0 || age > 150) {
        throw new IllegalArgumentException("年龄不合法: " + age);
    }
}
```

---

## 🧵 五、多线程与并发 【⭐⭐ 重难点】

### 5.1 线程基础

```java
// 方式一：继承Thread类
class MyThread extends Thread {
    @Override
    public void run() {
        for (int i = 0; i < 100; i++) {
            System.out.println(Thread.currentThread().getName() + "-" + i);
        }
    }
}

// 方式二：实现Runnable接口（推荐）
MyThread t1 = new MyThread();
t1.start(); // 启动线程，注意不是run()

Runnable task = () -> {
    System.out.println("线程任务：" + Thread.currentThread().getName());
};
Thread t2 = new Thread(task);
t2.start();

// 方式三：Callable + FutureTask（带返回值）
Callable<String> callable = () -> {
    Thread.sleep(1000);
    return "任务完成结果";
};
FutureTask<String> future = new FutureTask<>(callable);
Thread t3 = new Thread(future);
t3.start();
String result = future.get(); // 阻塞等待结果

// 方式四：线程池（生产环境推荐）
ExecutorService executor = Executors.newFixedThreadPool(4);
executor.submit(() -> System.out.println("线程池任务"));
executor.shutdown(); // 关闭线程池
```

### 5.2 线程安全问题 【⭐ 核心】

```java
// 问题：多个线程同时修改共享数据
private int count = 0;

public void increment() {
    count++; // 不是原子操作！可能丢失更新
}

// 解决方案一：synchronized 同步代码块
public synchronized void safeIncrement() {
    count++;
}

// 解决方案二：ReentrantLock（显式锁）
private ReentrantLock lock = new ReentrantLock();
public void lockIncrement() {
    lock.lock();
    try {
        count++;
    } finally {
        lock.unlock(); // 必须在finally中释放！
    }
}

// 解决方案三：Atomic原子类（CAS实现，无锁）
private AtomicInteger atomicCount = new AtomicInteger(0);
public void atomicIncrement() {
    atomicCount.incrementAndGet(); // 原子自增
}

// 解决方案四：volatile（保证可见性，但非原子操作）
private volatile boolean flag = false;
// volatile适用于状态标志、单次赋值的场景
```

### 5.3 线程池详解 【⭐⭐ 生产必备】

```java
// 创建线程池的正确姿势（不要用Executors工厂方法，容易OOM！）
ThreadPoolExecutor executor = new ThreadPoolExecutor(
    corePoolSize,      // 核心线程数（常驻线程数）
    maximumPoolSize,   // 最大线程数
    keepAliveTime,     // 非核心线程空闲存活时间
    TimeUnit.SECONDS,  // 时间单位
    new LinkedBlockingQueue<>(100),  // 任务队列（建议指定容量）
    new ThreadFactoryBuilder().setNameFormat("worker-%d").build(),
    new ThreadPoolExecutor.CallerRunsPolicy()  // 拒绝策略
);

// 四种拒绝策略：
// 1. AbortPolicy（默认）：抛出RejectedExecutionException
// 2 CallerRunsPolicy：由调用者线程执行该任务
// 3 DiscardPolicy：直接丢弃任务，不抛异常
// 4 DiscardOldestPolicy：丢弃队列中最旧的任务，重新提交

// 提交任务的方式：
executor.execute(runnable);     // 无返回值
Future<T> future = executor.submit(callable); // 有返回值
List<Future<T>> futures = executor.invokeAll(tasks); // 批量提交

// 关闭线程池：
executor.shutdown();              // 平滑关闭，不再接受新任务，等待已提交任务完成
executor.shutdownNow();           // 立即关闭，尝试中断正在执行的任务
```

---

## 🏗️ 六、Spring Framework 【⭐⭐⭐ 核心框架】

### 6.1 IOC容器（控制反转）

```java
// 传统方式：手动创建依赖对象
public class UserServiceImpl implements UserService {
    private UserDao userDao = new UserDaoImpl(); // 硬编码耦合
}

// IOC方式：依赖注入（DI），由Spring容器管理Bean
@Service
public class UserServiceImpl implements UserService {
    @Autowired
    private UserDao userDao; // Spring自动注入
    
    // 或者通过构造器注入（推荐）
    private final UserDao userDAO;
    
    @Autowired
    public UserServiceImpl(UserDao userDao) {
        this.userDao = userDao;
    }
}
```

#### Bean的作用域

| 作用域 | 说明 | 适用场景 |
|-------|------|----------|
| singleton | 单例（默认） | 无状态的Service |
| prototype | 每次请求创建新实例 | 有状态的Bean |
| request | 每次HTTP请求一个实例 | Web应用 |
| session | 每个Session一个实例 | Web应用 |

#### Bean的生命周期

```
实例化 → 属性填充 → BeanNameAware/BeanFactoryAware → 
BeanPostProcessor.postProcessBeforeInitialization → 
InitializingBean.afterPropertiesSet / @PostConstruct → init-method → 
BeanPostProcessor.postProcessAfterInitialization → 
使用中 → DisposableBean.destroy / @PreDestroy → destroy-method
```

### 6.2 AOP（面向切面编程）【⭐⭐ 重点】

```java
// 定义切面
@Aspect
@Component
public class LogAspect {

    // 定义切入点
    @Pointcut("execution(* com.example.service.*.*(..))")
    public void servicePointCut() {}

    // 前置通知：方法执行前
    @Before("servicePointCut()")
    public void beforeMethod(JoinPoint joinPoint) {
        String methodName = joinPoint.getSignature().getName();
        Object[] args = joinPoint.getArgs();
        System.out.println("调用方法: " + methodName + ", 参数: " + Arrays.toString(args));
    }

    // 后置通知：方法正常返回后
    @AfterReturning(pointcut = "servicePointCut()", returning = "result")
    public void afterReturning(Object result) {
        System.out.println("方法返回: " + result);
    }

    // 异常通知：方法抛出异常时
    @AfterThrowing(pointcut = "servicePointCut()", throwing = "ex")
    public void afterThrowing(Exception ex) {
        System.out.println("方法异常: " + ex.getMessage());
    }

    // 最终通知：无论是否异常都会执行（类似finally）
    @After("servicePointCut()")
    public void afterFinally() {
        System.out.println("方法执行完毕（最终通知）");
    }

    // 环绕通知：最强大的通知，可以完全控制方法执行
    @Around("servicePointCut()")
    public Object aroundMethod(ProceedingJoinPoint pjp) throws Throwable {
        long start = System.currentTimeMillis();
        Object result = pjp.proceed(); // 执行目标方法
        long time = System.currentTimeMillis() - start;
        System.out.println("方法耗时: " + time + "ms");
        return result;
    }
}
```

#### AOP核心概念

| 概念 | 说明 |
|------|------|
| **Aspect（切面）** | 横切关注点的模块化（如日志、事务、权限） |
| **Pointcut（切入点）** | 匹配哪些连接点需要被增强 |
| **Advice（通知）** | 切面在连接点上执行的动作（Before/After/Around等） |
| **Join Point（连接点）** | 程序执行的某个位置（如方法调用） |
| **Weaving（织入）** | 将切面应用到目标对象的过程 |
| **Target（目标对象）** | 被代理的对象 |
| **Proxy（代理对象）** | 包含原始对象+增强逻辑的对象 |

#### 动态代理两种方式

```java
// JDK动态代理（基于接口）
UserService proxy = (UserService) Proxy.newProxyInstance(
    target.getClass().getClassLoader(),
    target.getClass().getInterfaces(),
    (proxyObj, method, args) -> {
        System.out.println("前置增强");
        Object result = method.invoke(target, args);
        System.out.println("后置增强");
        return result;
    }
);

// CGLIB代理（基于继承，无需接口）
Enhancer enhancer = new Enhancer();
enhancer.setSuperClass(target.getClass());
enhancer.setCallback((MethodInterceptor) (obj, method, args, proxy) -> {
    System.out.println("前置增强");
    Object result = proxy.invokeSuper(obj, args);
    System.out.println("后置增强");
    return result;
});
UserService cglibProxy = (UserService) enhancer.create();

// Spring选择策略：目标类有接口用JDK代理，否则用CGLIB
```

---

## 🚀 七、Spring Boot 【⭐⭐ 必会】

### 7.1 常用注解

```java
@SpringBootApplication  // 启动类（包含@Configuration/@EnableAutoConfiguration/@ComponentScan）
@RestController           // Controller + ResponseBody（返回JSON）
@Controller               // MVC控制器
@Service                  // 服务层组件
@Repository               // 数据访问层
@Component                // 通用组件
@Configuration            // 配置类（替代XML配置）
@Bean                     // 定义Spring Bean的方法级注解
@Autowired                // 自动注入
@Value                    // 注入配置值
@Qualifier                // 指定注入的Bean名称
@Primary                  // 优先注入
@Lazy                     // 延迟初始化
@Scope("prototype")       // 指定作用域
@PostConstruct            // 初始化回调
@PreDestroy               // 销毁回调
```

### 7.2 配置管理

```yaml
# application.yml
server:
  port: 8080

spring:
  datasource:
    url: jdbc:mysql://localhost:3306/mydb?useSSL=false&serverTimezone=UTC
    username: root
    password: ${DB_PASSWORD:root}  # 支持环境变量和默认值
    driver-class-name: com.mysql.cj.jdbc.Driver
  
  jackson:
    date-format: yyyy-MM-dd HH:mm:ss
    time-zone: Asia/Shanghai

# 自定义配置
app:
  name: MyApplication
  version: 1.0.0
  features:
    - feature-a
    - feature-b
```

```java
// 读取配置
@Component
@ConfigurationProperties(prefix = "app") // 绑定前缀
@Data
public class AppProperties {
    private String name;
    private String version;
    private List<String> features;
}

// 或使用 @Value 注解
@Value("${app.name}")
private String appName;

// 多环境配置
# application-dev.yml    开发环境
# application-prod.yml   生产环境
# application-test.yml   测试环境
spring.profiles.active=dev
```

---

## 🗄️ 八、数据库与ORM

### 8.1 JDBC基础

```java
// 原生JDBC（了解即可，项目一般不用）
Connection conn = DriverManager.getConnection(url, username, password);
PreparedStatement pstmt = conn.prepareStatement("SELECT * FROM users WHERE id = ?");
pstmt.setInt(1, userId);
ResultSet rs = pstmt.executeQuery();
while (rs.next()) {
    User user = new User();
    user.setId(rs.getInt("id"));
    user.setName(rs.getString("name"));
}
// 关闭资源（注意顺序：ResultSet → Statement → Connection）
rs.close();
pstmt.close();
conn.close();
```

### 8.2 MyBatis核心

```xml
<!-- mapper.xml -->
<mapper namespace="com.example.mapper.UserMapper">
    <resultMap id="userResultMap" type="User">
        <id property="id" column="id"/>
        <result property="name" column="name"/>
        <result property="email" column="email"/>
    </resultMap>
    
    <!-- 基本CRUD -->
    <select id="selectById" resultMap="userResultMap">
        SELECT * FROM users WHERE id = #{id}
    </select>
    
    <select id="selectAll" resultMap="userResultMap">
        SELECT * FROM users
    </select>
    
    <insert id="insert" useGeneratedKeys="true" keyProperty="id">
        INSERT INTO users(name, email) VALUES(#{name}, #{email})
    </insert>
    
    <update id="update">
        UPDATE users SET name=#{name}, email=#{email} WHERE id=#{id}
    </update>
    
    <delete id="deleteById">
        DELETE FROM users WHERE id = #{id}
    </delete>
    
    <!-- 动态SQL -->
    <select id="findByCondition" resultMap="userResultMap">
        SELECT * FROM users
        <where>
            <if test="name != null and name != ''">
                AND name LIKE CONCAT('%', #{name}, '%')
            </if>
            <if test="status != null">
                AND status = #{status}
            </if>
        </where>
        ORDER BY create_time DESC
    </select>
</mapper>
```

```java
// Mapper接口
@Mapper  // 或在启动类上使用 @MapperScan("com.example.mapper")
public interface UserMapper {
    User selectById(@Param("id") Long id);
    List<User> findAll();
    int insert(User user);
    int update(User user);
    int deleteById(Long id);
    List<User> findByCondition(@Param("name") String name, 
                               @Param("status") Integer status);
}

// Service层调用
@Service
@Transactional  // 声明式事务
public class UserServiceImpl implements UserService {
    
    @Autowired
    private UserMapper userMapper;
    
    public User getUser(Long id) {
        return userMapper.selectById(id);
    }
    
    @Transactional(readOnly = true)  // 只读事务优化
    public List<User> searchUsers(String keyword) {
        return userMapper.findByCondition(keyword, null);
    }
}
```

### 8.3 事务管理 【⭐ 重点】

```java
// Spring声明式事务
@Transactional(
    propagation = Propagation.REQUIRED,  // 传播行为
    isolation = Isolation.READ_COMMITTED, // 隔离级别
    rollbackFor = Exception.class,       // 回滚规则
    timeout = 30                         // 超时时间（秒）
)
public void transferMoney(Long fromId, Long toId, BigDecimal amount) {
    // 扣款
    accountDao.decrease(fromId, amount);
    // 加款
    accountDao.increase(toId, amount);
}

// 事务传播行为（Propagation）:
// REQUIRED（默认）：存在则加入，不存在则新建
// REQUIRES_NEW：始终新建事务，挂起当前事务
// NESTED：嵌套事务（保存点机制）
// SUPPORTS：有事务就支持，没就以非事务运行
// NOT_SUPPORTED：以非事务运行，挂起当前事务
// NEVER：非事务运行，如果存在事务则抛异常
// MANDATORY：必须运行在事务内，否则抛异常

// 事务隔离级别（Isolation）:
// READ_UNCOMMITTED：脏读/不可重复读/幻读都可能出现
// READ_COMMITTED（MySQL默认）：防止脏读
// REPEATABLE_READ（Oracle默认）：防止不可重复读
// SERIALIZABLE：串行化，性能差
```

---

## ☁️ 九、微服务架构（Spring Cloud）

### 9.1 微服务组件

| 组件 | 功能 | 常见选型 |
|------|------|---------|
| 注册中心 | 服务注册与发现 | Eureka / Nacos / Consul |
| 远程调用 | 服务间通信 | OpenFeign / RestTemplate |
| 网关 | 路由转发、限流熔断 | Gateway / Zuul |
| 配置中心 | 统一配置管理 | Nacos Config / Spring Cloud Config |
| 熔断降级 | 故障保护 | Sentinel / Hystrix（已停更） |
| 链路追踪 | 请求链路分析 | Sleuth + Zipkin / SkyWalking |
| 消息队列 | 异步解耦 | RabbitMQ / Kafka / RocketMQ |

### 9.2 Nacos注册中心

```yaml
# bootstrap.yml
spring:
  cloud:
    nacos:
      discovery:
        server-addr: localhost:8848
        namespace: dev
        group: DEFAULT_GROUP
      config:
        server-addr: localhost:8848
        file-extension: yaml
        shared-configs:
          - data-id: common.yaml
            group: DEFAULT_GROUP
            refresh: true
```

```java
// OpenFeign远程调用
@FeignClient(name = "order-service", fallbackFactory = OrderClientFallback.class)
public interface OrderClient {
    @GetMapping("/api/orders/{orderId}")
    OrderDTO getOrder(@PathVariable Long orderId);
    
    @PostMapping("/api/orders")
    Result<Long> createOrder(@RequestBody CreateOrderRequest request);
}

// 熔断降级工厂
@Component
@Slf4j
public class OrderClientFallback implements FallbackFactory<OrderClient> {
    @Override
    public OrderClient create(Throwable cause) {
        return new OrderClient() {
            @Override
            public OrderDTO getOrder(Long orderId) {
                log.warn("order-service不可用，触发熔断: {}", cause.getMessage());
                return OrderDTO.empty(); // 返回兜底数据
            }
        };
    }
}
```

---

## 🐳 十、Docker容器化

```dockerfile
# Dockerfile最佳实践
FROM openjdk:17-jdk-slim as builder
WORKDIR /app
COPY pom.xml .
RUN mvn dependency:go-offline -B
COPY src ./src
RUN mvn package -DskipTests -B
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=builder /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "-Xms256m", "-Xmx512m", "app.jar"]
```

```yaml
# docker-compose.yml
version: '3.8'
services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: ${MYSQL_ROOT_PASSWORD}
      MYSQL_DATABASE: myapp
    ports:
      - "3306:3306"
    volumes:
      - mysql_data:/var/lib/mysql
    healthcheck:
      test: ["CMD", "mysqladmin", "ping"]
      interval: 10s
      retries: 5
  
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
  
  app:
    build: .
    ports:
      - "8080:8080"
    depends_on:
      mysql:
        condition: service_healthy
      redis:
        condition: service_started
    environment:
      SPRING_DATASOURCE_URL: jdbc:mysql://mysql:3306/myapp
      SPRING_REDIS_HOST: redis

volumes:
  mysql_data:
```

---

## 💡 十一、重难点总结速查表

### 高频面试重点（按优先级排序）

| 优先级 | 知识点 | 面试频率 | 难度 |
|:---:|--------|:---:|:---:|
| 1 | HashMap源码及扩容机制 | ★★★★★ | ⭐⭐⭐ |
| 2 | Spring IOC/AOP原理 | ★★★★★ | ⭐⭐⭐ |
| 3 | 多线程/并发编程 | ★★★★★ | ⭐⭐⭐⭐ |
| 4 | JVM内存模型与GC | ★★★★☆ | ⭐⭐⭐⭐ |
| 5 | Spring事务传播行为 | ★★★★☆ | ⭐⭐⭐ |
| 6 | MySQL索引原理/SQL优化 | ★★★★☆ | ⭐⭐⭐ |
| 7 | 设计模式（单例/工厂/代理） | ★★★☆☆ | ⭐⭐ |
| 8 | Redis缓存穿透/雪崩/击穿 | ★★★☆☆ | ⭐⭐⭐ |
| 9 | 分布式事务解决方案 | ★★★☆☆ | ⭐⭐⭐⭐ |
| 10 | JVM类加载机制 | ★★☆☆☆ | ⭐⭐⭐ |

### 学习建议路线

```
第一阶段（基础夯实）：
  Java基础语法 → OOP三大特性 → 集合框架 → 异常处理 → IO流
       ↓
第二阶段（进阶提升）：
  多线程并发 → JVM原理 → 设计模式 → 反射/注解
       ↓
第三阶段（框架掌握）：
  Spring IOC → Spring AOP → Spring MVC → MyBatis → Spring Boot
       ↓
第四阶段（工程能力）：
  MySQL调优 → Redis → RabbitMQ/Kafka → Docker部署
       ↓
第五阶段（架构拓展）：
  Spring Cloud微服务 → 分布式系统设计 → 性能优化
```

---

## 📖 十二、推荐学习资料

### 书籍

| 书名 | 适合阶段 | 特点 |
|------|---------|------|
| 《Java核心技术 卷I》 | 入门 | 经典教材，系统全面 |
| 《Effective Java》 | 进阶 | 78条最佳实践，面试宝典 |
| 《深入理解Java虚拟机》 | 高阶 | JVM权威指南 |
| 《Java并发编程实战》 | 进阶 | 并发编程圣经 |
| 《Spring揭秘》 | 中级 | Spring原理深度解析 |
| 《高性能MySQL》 | 进阶 | 数据库优化必读 |

### 在线资源

- **Oracle官方文档**: https://docs.oracle.com/javase/
- **Spring官方文档**: https://docs.spring.io/spring-framework/reference/
- **Baeldung教程**: https://www.baeldung.com/ （质量极高）
- **GitHub awesome-java**: https://github.com/akullpp/awesome-java

### 工具

| 工具 | 用途 | 下载地址 |
|-----|------|---------|
| IntelliJ IDEA | IDE（强烈推荐） | jetbrains.com/idea |
| JProfiler | 性能分析 | ej-technologies.com |
| Arthas（阿尔萨斯） | 线上诊断 | alibaba.github.io/arthas |
| Postman/Apifox | API测试 | postman.com / apifox.cn |
| DBeaver | 数据库客户端 | dbeaver.io |

---

> **📝 版本说明**：本文档基于 Java 17 LTS + Spring Boot 3.x 编写，涵盖了从入门到进阶的核心知识点。建议配合实际项目练习，理论与实践相结合才能高效掌握。
