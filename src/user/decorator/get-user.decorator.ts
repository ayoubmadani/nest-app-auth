import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const GetUser = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;

    // إذا مررت اسم حقل معين للـ decorator (مثل @GetUser('id')) سيعيد ذلك الحقل فقط
    return data ? user?.[data] : user;
  },
);