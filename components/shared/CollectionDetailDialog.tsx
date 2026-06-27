import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import type { Collection, Product } from "@/data/collections";
import { getOrderContact } from "@/data/socials";

type Props = {
  collection: Collection | null;
  activeProductId?: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CollectionDetailDialog({
  collection,
  activeProductId,
  open,
  onOpenChange,
}: Props) {
  const order = getOrderContact();
  if (!collection) return null;

  const activeProduct: Product | undefined =
    collection.products.find((p) => p.id === activeProductId) ?? collection.products[0];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        dir="rtl"
        className="max-h-[92vh] max-w-3xl overflow-y-auto rounded-3xl border-foreground/10 bg-background p-0"
      >
        <div
          className="relative h-56 w-full overflow-hidden rounded-t-3xl md:h-72"
          style={{ backgroundColor: activeProduct?.color }}
        >
          {activeProduct && (
            <img
              src={activeProduct.image}
              alt={activeProduct.name}
              width={1024}
              height={1280}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          <div className="absolute bottom-5 right-6 text-[10px] tracking-[0.5em] text-foreground/70">
            {collection.subtitle}
          </div>
        </div>

        <div className="px-7 pb-8 pt-6 md:px-10 md:pb-10">
          <DialogHeader className="text-right">
            <DialogTitle className="font-display text-3xl text-foreground md:text-4xl">
              {collection.name}
            </DialogTitle>
            <DialogDescription className="mt-3 text-sm leading-loose text-foreground/65 md:text-base">
              {collection.description}
            </DialogDescription>
          </DialogHeader>

          <div className="mt-8 text-[10px] tracking-[0.5em] text-foreground/50">
            رایحه‌های این کالکشن
          </div>

          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {collection.products.map((p) => (
              <li
                key={p.id}
                className={`flex items-center gap-4 rounded-2xl border p-3 transition-colors ${
                  p.id === activeProduct?.id
                    ? "border-foreground/30 bg-foreground/[0.03]"
                    : "border-foreground/10"
                }`}
              >
                <div
                  className="h-14 w-14 shrink-0 overflow-hidden rounded-xl"
                  style={{ backgroundColor: p.color }}
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    width={120}
                    height={120}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-lg text-foreground">{p.name}</div>
                  <div className="truncate text-xs text-foreground/60">{p.mood}</div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[var(--rozaan-primary)] p-5 sm:flex-row">
            <div className="text-center sm:text-right">
              <div className="text-sm text-foreground/70">دوست داری امتحانش کنی؟</div>
              <div className="mt-1 text-xs text-foreground/55">
                سفارش از طریق تلگرام و بله
              </div>
            </div>
            <a
              href={order.primaryUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-foreground px-7 py-3 text-sm text-background transition-opacity hover:opacity-90"
            >
              <span dir="ltr">{order.primaryHandle}</span>
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
