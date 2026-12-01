import test from "node:test";
import assert from "node:assert/strict";
import { freeSubmissionUpdate } from "../lib/free-submission.ts";
import { developerCohorts } from "../lib/developer-report.ts";
import { inboxDisposition, requestedWorkLabel } from "../lib/inbox-presentation.ts";

test("free completion is idempotent and cannot overwrite decisions, service requests or billing", () => {
  const saved = {kind:"app",status:"received",selectedProduct:"focused_test",serviceInquiryAt:10,workflowHistory:[{kind:"note"}],listingPaymentStatus:"unpaid"};
  const before=structuredClone(saved);
  const patch=freeSubmissionUpdate(saved,undefined,100);
  assert.deepEqual(patch,{freeSubmittedAt:100});
  assert.deepEqual(saved,before);
  assert.deepEqual(freeSubmissionUpdate({...saved,...patch},undefined,200),patch);
  assert.equal(inboxDisposition({...saved,...patch}).completed,false);
  assert.equal(requestedWorkLabel({kind:"app",submissionVersion:"developer-1",freeSubmittedAt:100}),"Free submission received");
  for(const status of ["creating","checkout_open","pending","paid","refunded","partially_refunded"]) assert.throws(()=>freeSubmissionUpdate(saved,status,100));
  for(const previous of [{...saved,deletedAt:1},{...saved,kind:"correction"},{...saved,listingPurchasedAt:10}]) assert.throws(()=>freeSubmissionUpdate(previous,undefined,100));
});

test("reports distinguish saved-only requests, free completions and later upgrades without erasing refunded sales", () => {
  const start=Date.parse("2026-11-01"),now=start+10*86400000;
  const row=developerCohorts([
    {pageOneCompletedAt:start},
    {pageOneCompletedAt:start,freeSubmittedAt:start+1},
    {pageOneCompletedAt:start,freeSubmittedAt:start+1,listingPurchasedAt:start+2,order:{livemode:true,grossCents:2000,refundedCents:2000}},
    {pageOneCompletedAt:start,freeSubmittedAt:now-1},
    {pageOneCompletedAt:start,freeSubmittedAt:start+1,serviceInquiryAt:start+2},
    {pageOneCompletedAt:start,testData:true,freeSubmittedAt:start+1},
  ],now)[0];
  assert.equal(row.pageOne,5);
  assert.equal(row.freeOnly,1);
  assert.equal(row.freeCompleted,3);
  assert.equal(row.freeCompletedToDate,4);
  assert.equal(row.paidOrdersToDate,1);
  assert.equal(row.noChoiceToDate,1);
  assert.equal(row.purchase,1);
  assert.equal(row.inquiry,1);
  assert.equal(row.neitherAfterWindow,2);
  assert.equal(row.listingRefundCents,2000);
  assert.equal(row.freeOnly+row.purchase+row.inquiry+row.both+row.neitherPending+row.neitherAfterWindow,row.pageOne);
});
